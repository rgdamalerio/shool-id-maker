/**
 * Client-side image auto-enhancement using Canvas API.
 * Applies brightness, contrast, saturation adjustments and a sharpening kernel.
 */

export async function enhanceImage(dataUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      try {
        // Create canvas at original image dimensions
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });

        if (!ctx) {
          resolve(dataUrl); // Fallback to original if canvas not supported
          return;
        }

        // Step 1: Apply brightness, contrast, and saturation via CSS filters
        ctx.filter = "brightness(1.1) contrast(1.15) saturate(1.1)";
        ctx.drawImage(img, 0, 0);

        // Step 2: Apply sharpening convolution kernel
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const sharpened = applySharpenKernel(imageData);
        ctx.putImageData(sharpened, 0, 0);

        // Return enhanced image
        resolve(canvas.toDataURL("image/jpeg", 0.92));
      } catch {
        resolve(dataUrl); // Fallback to original on error
      }
    };
    img.onerror = () => reject(new Error("Failed to load image for enhancement"));
    img.src = dataUrl;
  });
}

/**
 * Applies a 3x3 sharpening convolution kernel to image data.
 * Kernel:
 *  [ 0, -1,  0]
 *  [-1,  5, -1]
 *  [ 0, -1,  0]
 */
function applySharpenKernel(imageData: ImageData): ImageData {
  const { width, height, data } = imageData;
  const output = new ImageData(new Uint8ClampedArray(data), width, height);
  const outData = output.data;

  // Sharpening kernel (subtle)
  const kernel = [
    0, -0.5, 0,
    -0.5, 3, -0.5,
    0, -0.5, 0,
  ];

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      for (let c = 0; c < 3; c++) {
        // Channel: 0=R, 1=G, 2=B (skip alpha)
        let val = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            const idx = ((y + ky) * width + (x + kx)) * 4 + c;
            val += data[idx] * kernel[(ky + 1) * 3 + (kx + 1)];
          }
        }
        const idx = (y * width + x) * 4 + c;
        outData[idx] = Math.min(255, Math.max(0, val));
      }
    }
  }

  return output;
}

/**
 * Removes faux checkerboard (gray & white squares) and white backgrounds from a seal/logo image.
 */
export async function removeImageWhiteBackground(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const { data, width, height } = imageData;

        // Check if pixel is background (checkerboard gray/white or pure white)
        const isBackground = (i: number) => {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxDiff = Math.max(Math.abs(r - g), Math.abs(g - b), Math.abs(r - b));
          // Neutral gray/white (small color diff) and bright enough
          return maxDiff < 30 && r > 115 && g > 115 && b > 115;
        };

        const visited = new Uint8Array(width * height);
        const queue: number[] = [];

        // Add 4 outer edges to queue
        for (let x = 0; x < width; x++) {
          queue.push(x, 0);
          queue.push(x, height - 1);
        }
        for (let y = 0; y < height; y++) {
          queue.push(0, y);
          queue.push(width - 1, y);
        }

        while (queue.length > 0) {
          const y = queue.pop()!;
          const x = queue.pop()!;
          const idx = y * width + x;

          if (visited[idx]) continue;
          visited[idx] = 1;

          const pIdx = idx * 4;
          if (isBackground(pIdx)) {
            data[pIdx + 3] = 0; // Alpha = 0 (Transparent)

            if (x > 0 && !visited[idx - 1]) queue.push(x - 1, y);
            if (x < width - 1 && !visited[idx + 1]) queue.push(x + 1, y);
            if (y > 0 && !visited[idx - width]) queue.push(x, y - 1);
            if (y < height - 1 && !visited[idx + width]) queue.push(x, y + 1);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
