"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { Theme, SchoolData, StudentData } from "@/config/config";
import IDCardFront from "./IDCardFront";
import IDCardBack from "./IDCardBack";
import { exportToPDF, exportBothImagesCombined } from "@/utils/pdfExporter";
import { validateSchoolAndStudentForm } from "@/utils/validation";

interface CardPreviewProps {
  theme: Theme;
  schoolData: SchoolData;
  studentData: StudentData;
  setValidationErrors: (errors: Record<string, boolean>) => void;
}

export default function CardPreview({
  theme,
  schoolData,
  studentData,
  setValidationErrors,
}: CardPreviewProps) {
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<string | null>(null);

  // Validate form fields before any action and trigger inline error tooltips
  const checkFormValidation = (): boolean => {
    const result = validateSchoolAndStudentForm(schoolData, studentData);
    if (!result.isValid) {
      const errMap: Record<string, boolean> = {};
      result.missingFields.forEach((item) => {
        errMap[item.key] = true;
      });

      // Populate inline errors on form fields
      setValidationErrors(errMap);

      // Open school details if any school field has error
      const schoolDetails = document.querySelector(".form-section") as HTMLDetailsElement | null;
      if (schoolDetails) {
        schoolDetails.open = true;
      }

      // Smooth scroll to form section and focus first missing field
      setTimeout(() => {
        const firstErrorEl = document.querySelector(".input-error, .upload-area.input-error") as HTMLElement | null;
        if (firstErrorEl) {
          firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
          if (typeof firstErrorEl.focus === "function") {
            firstErrorEl.focus();
          }
        } else {
          const formEl = document.getElementById("form-section");
          if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);

      return false;
    }

    setValidationErrors({});
    return true;
  };

  // Track active card via scroll position
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.offsetWidth;
    setActiveCard(scrollLeft > cardWidth / 2 ? 1 : 0);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Scroll to specific card
  const scrollToCard = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const cardWidth = container.offsetWidth;
    container.scrollTo({ left: cardWidth * index, behavior: "smooth" });
  };

  // Direct Browser Print (window.print())
  const handleDirectPrint = () => {
    if (!checkFormValidation()) return;
    window.print();
  };

  // Handle PDF export
  const handleExportPDF = async () => {
    if (!checkFormValidation()) return;
    if (!frontRef.current || !backRef.current) return;
    setIsExporting(true);
    setExportType("pdf");
    try {
      await exportToPDF(frontRef.current, backRef.current, studentData.name);
    } catch (error) {
      console.error("PDF export failed:", error);
      alert("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
      setExportType(null);
    }
  };

  // Handle PNG Image export (Saves both Front & Back combined)
  const handleExportImages = async () => {
    if (!checkFormValidation()) return;
    if (!frontRef.current || !backRef.current) return;
    setIsExporting(true);
    setExportType("image");
    try {
      await exportBothImagesCombined(frontRef.current, backRef.current, studentData.name);
    } catch (error) {
      console.error("Image export failed:", error);
      alert("Failed to export PNG image.");
    } finally {
      setIsExporting(false);
      setExportType(null);
    }
  };

  return (
    <div className="card-preview-wrapper">
      <div className="preview-label">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Live Preview
      </div>

      {/* Swipable Card Container */}
      <div className="card-scroll-container" ref={scrollContainerRef}>
        <div className="card-scroll-track">
          <div className="card-slide">
            <IDCardFront
              ref={frontRef}
              theme={theme}
              schoolData={schoolData}
              studentData={studentData}
            />
          </div>
          <div className="card-slide">
            <IDCardBack
              ref={backRef}
              theme={theme}
              schoolData={schoolData}
              studentData={studentData}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="card-nav">
        <button
          className="nav-arrow"
          onClick={() => scrollToCard(0)}
          disabled={activeCard === 0}
          aria-label="View front card"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="card-dots">
          <button
            className={`dot ${activeCard === 0 ? "active" : ""}`}
            onClick={() => scrollToCard(0)}
            aria-label="Front card"
          />
          <button
            className={`dot ${activeCard === 1 ? "active" : ""}`}
            onClick={() => scrollToCard(1)}
            aria-label="Back card"
          />
        </div>

        <button
          className="nav-arrow"
          onClick={() => scrollToCard(1)}
          disabled={activeCard === 1}
          aria-label="View back card"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      <div className="card-label">
        {activeCard === 0 ? "Front Card" : "Back Card"}
      </div>

      {/* Print & Download Action Group */}
      <div className="export-actions-group">
        {/* Direct Browser Print (Primary Option) */}
        <button className="export-btn primary-print-btn" onClick={handleDirectPrint}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print
        </button>

        {/* Secondary Row: Save as PDF & Save (PNG) */}
        <div className="secondary-export-row">
          <button
            className="export-btn secondary-btn"
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            {isExporting && exportType === "pdf" ? (
              <>
                <span className="spinner" /> Generating...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Save as PDF
              </>
            )}
          </button>

          <button
            className="export-btn secondary-btn"
            onClick={handleExportImages}
            disabled={isExporting}
          >
            {isExporting && exportType === "image" ? (
              <>
                <span className="spinner" /> Saving...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                Save (PNG)
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
