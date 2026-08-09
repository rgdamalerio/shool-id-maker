/**
 * Export and Print Utilities for School ID Cards.
 * Supports PDF export, PNG image export, and Direct Browser Printing.
 */
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Standard CR-80 ID card dimensions in mm (ISO/IEC 7810)
const CARD_WIDTH_MM = 85.6;
const CARD_HEIGHT_MM = 53.98;

/**
 * Creates an exact-ratio offscreen clone of an ID card element to guarantee
 * 100% pixel accuracy during html2canvas rendering, avoiding mobile stretch/shrink issues.
 */
async function captureCardCanvas(element: HTMLElement): Promise<HTMLCanvasElement> {
  const container = document.createElement("div");
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.top = "-9999px";
  container.style.width = "342.4px"; // 85.6 * 4
  container.style.height = "215.9px"; // 53.98 * 4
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
 * Exports Front & Back ID Cards as a crisp, dimension-accurate PDF.
 */
export async function exportToPDF(
  frontElement: HTMLElement,
  backElement: HTMLElement,
  studentName: string
): Promise<void> {
  const frontCanvas = await captureCardCanvas(frontElement);
  const backCanvas = await captureCardCanvas(backElement);

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [CARD_WIDTH_MM, CARD_HEIGHT_MM],
  });

  // Front Card
  const frontImgData = frontCanvas.toDataURL("image/png");
  pdf.addImage(frontImgData, "PNG", 0, 0, CARD_WIDTH_MM, CARD_HEIGHT_MM);

  // Back Card
  pdf.addPage([CARD_WIDTH_MM, CARD_HEIGHT_MM], "landscape");
  const backImgData = backCanvas.toDataURL("image/png");
  pdf.addImage(backImgData, "PNG", 0, 0, CARD_WIDTH_MM, CARD_HEIGHT_MM);

  const safeName = studentName.trim().replace(/\s+/g, "-") || "student";
  pdf.save(`${safeName}-ID-Card.pdf`);
}

/**
 * Exports Front & Back ID Cards as individual PNG image files.
 */
export async function exportToImages(
  frontElement: HTMLElement,
  backElement: HTMLElement,
  studentName: string
): Promise<void> {
  const frontCanvas = await captureCardCanvas(frontElement);
  const backCanvas = await captureCardCanvas(backElement);
  const safeName = studentName.trim().replace(/\s+/g, "-") || "student";

  // Download Front PNG
  const frontLink = document.createElement("a");
  frontLink.download = `${safeName}-ID-Front.png`;
  frontLink.href = frontCanvas.toDataURL("image/png");
  frontLink.click();

  // Short timeout before second download
  await new Promise((res) => setTimeout(res, 300));

  // Download Back PNG
  const backLink = document.createElement("a");
  backLink.download = `${safeName}-ID-Back.png`;
  backLink.href = backCanvas.toDataURL("image/png");
  backLink.click();
}
