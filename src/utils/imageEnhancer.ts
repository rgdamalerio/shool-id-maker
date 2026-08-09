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
