"use client";

import { useState, useEffect, useCallback } from "react";

export default function FloatingScrollButton() {
  const [isNearPreview, setIsNearPreview] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const checkScrollPosition = useCallback(() => {
    // Only show on small/medium screens where single-column layout applies
    if (window.innerWidth > 900) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    const previewEl = document.getElementById("preview-section");
    if (!previewEl) return;

    const rect = previewEl.getBoundingClientRect();
    // If the top of preview-section is near or above middle of viewport
    if (rect.top <= window.innerHeight * 0.6) {
      setIsNearPreview(true);
    } else {
      setIsNearPreview(false);
    }
  }, []);

  useEffect(() => {
    checkScrollPosition();
    window.addEventListener("scroll", checkScrollPosition, { passive: true });
    window.addEventListener("resize", checkScrollPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScrollPosition);
      window.removeEventListener("resize", checkScrollPosition);
    };
  }, [checkScrollPosition]);

  const handleScroll = () => {
    if (isNearPreview) {
      const formEl = document.getElementById("form-section") || document.body;
      formEl.scrollIntoView({ behavior: "smooth" });
    } else {
      const previewEl = document.getElementById("preview-section");
      if (previewEl) {
        previewEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  if (!isVisible) return null;

  return (
    <button
      className={`floating-scroll-btn ${isNearPreview ? "at-preview" : "at-form"}`}
      onClick={handleScroll}
      aria-label={isNearPreview ? "Scroll to edit form" : "Scroll to card preview"}
      title={isNearPreview ? "Scroll to Form" : "Scroll to Preview"}
    >
      {isNearPreview ? (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
          <span>Edit Form</span>
        </>
      ) : (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>View Preview</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "-2px" }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </>
      )}
    </button>
  );
}
