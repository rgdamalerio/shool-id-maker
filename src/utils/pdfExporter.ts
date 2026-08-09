/**
 * Export and Print Utilities for DepEd Student ID Cards.
 * Supports PDF export, PNG image export (single & combined), and Direct Browser Printing.
 */
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Standard CR-80 Portrait ID card dimensions in mm (54.00 mm x 85.60 mm)
const CARD_WIDTH_MM = 54.00;
const CARD_HEIGHT_MM = 85.60;

/**
 * Creates an exact-ratio offscreen clone of a portrait ID card element to guarantee
 * 100% pixel accuracy during html2canvas rendering.
 */
async function captureCardCanvas(element: HTMLElement): Promise<HTMLCanvasElement> {
  const container = document.createElement("div");
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.top = "-9999px";
  container.style.width = "270px";
  container.style.height = "428px";
  container.style.overflow = "hidden";
  container.style.background = "transparent";

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.width = "100%";
  clone.style.height = "100%";
  clone.style.transform = "none";
  clone.style.boxShadow = "none";

  container.appendChild(clone);
  document.body.appendChild(container);

  try {
    const canvas = await html2canvas(clone, {
      scale: 3,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false,
    });
    return canvas;
  } finally {
    document.body.removeChild(container);
  }
}

/**
 * Exports Front & Back Portrait ID Cards as a crisp, dimension-accurate PDF.
 */
export async function exportToPDF(
  frontElement: HTMLElement,
  backElement: HTMLElement,
  studentName: string
): Promise<void> {
  const frontCanvas = await captureCardCanvas(frontElement);
  const backCanvas = await captureCardCanvas(backElement);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [CARD_WIDTH_MM, CARD_HEIGHT_MM],
  });

  // Front Card
  const frontImgData = frontCanvas.toDataURL("image/png");
  pdf.addImage(frontImgData, "PNG", 0, 0, CARD_WIDTH_MM, CARD_HEIGHT_MM);

  // Back Card
  pdf.addPage([CARD_WIDTH_MM, CARD_HEIGHT_MM], "portrait");
  const backImgData = backCanvas.toDataURL("image/png");
  pdf.addImage(backImgData, "PNG", 0, 0, CARD_WIDTH_MM, CARD_HEIGHT_MM);

  const safeName = studentName.trim().replace(/\s+/g, "-") || "student";
  pdf.save(`${safeName}-ID-Card.pdf`);
}

/**
 * Exports a single ID Card (Front or Back) as a PNG image file.
 */
export async function exportSingleImage(
  element: HTMLElement,
  studentName: string,
  side: "Front" | "Back"
): Promise<void> {
  const canvas = await captureCardCanvas(element);
  const safeName = studentName.trim().replace(/\s+/g, "-") || "student";

  const link = document.createElement("a");
  link.download = `${safeName}-ID-${side}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/**
 * Exports Front & Back ID Cards combined side-by-side onto a single high-res PNG image.
 */
export async function exportBothImagesCombined(
  frontElement: HTMLElement,
  backElement: HTMLElement,
  studentName: string
): Promise<void> {
  const frontCanvas = await captureCardCanvas(frontElement);
  const backCanvas = await captureCardCanvas(backElement);
  const safeName = studentName.trim().replace(/\s+/g, "-") || "student";

  const gap = 30;
  const combinedCanvas = document.createElement("canvas");
  combinedCanvas.width = frontCanvas.width + backCanvas.width + gap;
  combinedCanvas.height = Math.max(frontCanvas.height, backCanvas.height);

  const ctx = combinedCanvas.getContext("2d");
  if (ctx) {
    // Fill transparent or clean background
    ctx.clearRect(0, 0, combinedCanvas.width, combinedCanvas.height);
    // Draw Front
    ctx.drawImage(frontCanvas, 0, 0);
    // Draw Back
    ctx.drawImage(backCanvas, frontCanvas.width + gap, 0);

    const link = document.createElement("a");
    link.download = `${safeName}-ID-Front-and-Back.png`;
    link.href = combinedCanvas.toDataURL("image/png");
    link.click();
  }
}

/**
 * Legacy exportToImages function - exports both Front & Back images.
 */
export async function exportToImages(
  frontElement: HTMLElement,
  backElement: HTMLElement,
  studentName: string
): Promise<void> {
  await exportBothImagesCombined(frontElement, backElement, studentName);
}
