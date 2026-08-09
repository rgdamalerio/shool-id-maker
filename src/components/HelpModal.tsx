"use client";

import { useState, useEffect } from "react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = "quickstart" | "photo" | "print" | "faq";

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("quickstart");

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} aria-modal="true" role="dialog">
      <div
        className="help-modal modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header help-modal-header">
          <div className="help-header-title">
            <div className="help-icon-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <div>
              <h3>How to Use School ID Maker</h3>
              <p className="help-subtitle">Complete guide & tips for generating student IDs</p>
            </div>
          </div>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close Help Modal"
            title="Close (Esc)"
          >
            &times;
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="help-tabs" role="tablist">
          <button
            className={`help-tab-btn ${activeTab === "quickstart" ? "active" : ""}`}
            onClick={() => setActiveTab("quickstart")}
            role="tab"
            aria-selected={activeTab === "quickstart"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Quick Start
          </button>
          <button
            className={`help-tab-btn ${activeTab === "photo" ? "active" : ""}`}
            onClick={() => setActiveTab("photo")}
            role="tab"
            aria-selected={activeTab === "photo"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            Photo Guide
          </button>
          <button
            className={`help-tab-btn ${activeTab === "print" ? "active" : ""}`}
            onClick={() => setActiveTab("print")}
            role="tab"
            aria-selected={activeTab === "print"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print & Export
          </button>
          <button
            className={`help-tab-btn ${activeTab === "faq" ? "active" : ""}`}
            onClick={() => setActiveTab("faq")}
            role="tab"
            aria-selected={activeTab === "faq"}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            FAQ & Privacy
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="help-modal-body modal-body">
          {/* TAB 1: QUICK START */}
          {activeTab === "quickstart" && (
            <div className="help-tab-content">
              <div className="help-intro-box">
                <p>Follow these 5 simple steps to quickly design, customize, and print high-quality student ID cards.</p>
              </div>

              <div className="help-steps-list">
                <div className="help-step-card">
                  <div className="step-number">1</div>
                  <div className="step-details">
                    <h4>Fill School Information</h4>
                    <p>Enter your school name, region, division, district, school year, and signatory names (Adviser & Principal/Head Teacher). Upload your school logo to personalize the header layout.</p>
                  </div>
                </div>

                <div className="help-step-card">
                  <div className="step-number">2</div>
                  <div className="step-details">
                    <h4>Enter Student Details</h4>
                    <p>Provide the student&apos;s LRN, full name, grade level, section, birthdate, address, parent/guardian name, and emergency contact phone number.</p>
                  </div>
                </div>

                <div className="help-step-card">
                  <div className="step-number">3</div>
                  <div className="step-details">
                    <h4>Upload & Enhance Student Photo</h4>
                    <p>Select a 2x2 or passport style portrait photo. Use the built-in image editor to automatically remove white backgrounds, crop, rotate, zoom, or adjust brightness and contrast.</p>
                  </div>
                </div>

                <div className="help-step-card">
                  <div className="step-number">4</div>
                  <div className="step-details">
                    <h4>Choose Color Theme</h4>
                    <p>Use the theme switcher in the top navigation bar to select color presets that match your school&apos;s branding (e.g., DepEd Blue, Emerald Green, Royal Gold, Crimson, Maroon, Purple, Navy, Slate).</p>
                  </div>
                </div>

                <div className="help-step-card">
                  <div className="step-number">5</div>
                  <div className="step-details">
                    <h4>Preview, Flip & Download</h4>
                    <p>Review both Front and Back sides of the card in real-time. Click <strong>Download ID Card</strong> to save as high-resolution PNG, or click <strong>Print ID Sheet</strong> to format for paper printing.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PHOTO GUIDE */}
          {activeTab === "photo" && (
            <div className="help-tab-content">
              <div className="help-intro-box">
                <p>Get crisp, professional-looking student portraits with our automatic enhancement and editing tools.</p>
              </div>

              <div className="help-feature-grid">
                <div className="feature-card">
                  <div className="feature-icon">✨</div>
                  <h4>Auto Background Removal</h4>
                  <p>When you upload a photo with a standard plain or white background, the system automatically removes background noise to make it transparent or blend seamlessly with your selected ID theme.</p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">🔍</div>
                  <h4>Built-in Crop & Zoom</h4>
                  <p>Click the <strong>&ldquo;Edit Photo&rdquo;</strong> button under the photo field to launch the photo editor modal. Drag to pan, adjust zoom sliders, and center the student&apos;s head and shoulders.</p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">☀️</div>
                  <h4>Brightness & Contrast Controls</h4>
                  <p>Fix dim lighting or overexposed photos directly inside the app. Adjust contrast for sharper details before embedding into the ID card preview.</p>
                </div>

                <div className="feature-card">
                  <div className="feature-icon">💡</div>
                  <h4>Recommended Photo Format</h4>
                  <p>For best quality, use high-resolution JPG or PNG images (min. 600x600 px) taken against a solid light background with good facial lighting.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRINT & EXPORT */}
          {activeTab === "print" && (
            <div className="help-tab-content">
              <div className="help-intro-box">
                <p>Learn how to print accurate standard CR80 PVC size ID cards or export high-res images for bulk production.</p>
              </div>

              <div className="help-steps-list">
                <div className="help-info-card">
                  <div className="info-card-header">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                    <h4>Standard ID Card Dimensions (CR80)</h4>
                  </div>
                  <p>The generated ID card matches standard PVC credit card size dimensions:</p>
                  <ul className="info-bullets">
                    <li><strong>Dimensions:</strong> 3.375 inches &times; 2.125 inches (85.6 mm &times; 53.9 mm)</li>
                    <li><strong>Aspect Ratio:</strong> Standard Vertical Portrait / ID orientation</li>
                    <li><strong>Resolution:</strong> Rendered at 300 DPI high clarity output</li>
                  </ul>
                </div>

                <div className="help-info-card">
                  <div className="info-card-header">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 6 2 18 2 18 9" />
                      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                      <rect x="6" y="14" width="12" height="8" />
                    </svg>
                    <h4>Printing Tips on Standard Printers</h4>
                  </div>
                  <ul className="info-bullets">
                    <li>Use <strong>Glossy Photo Paper (200-250 gsm)</strong> or <strong>PVC Printable ID Sheets</strong> for maximum durability.</li>
                    <li>In your printer settings, select <strong>Actual Size / 100% Scale</strong> (do NOT select &quot;Fit to Printable Area&quot;).</li>
                    <li>Print both Front and Back pages, insert into a standard ID pouch/laminating film, and run through a laminator machine.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FAQ & DATA PRIVACY */}
          {activeTab === "faq" && (
            <div className="help-tab-content">
              <div className="help-faq-list">
                <div className="faq-item">
                  <h4>🔒 Is student data uploaded or stored on any server?</h4>
                  <p><strong>No! 100% Private & In-Browser.</strong> All student photos, LRNs, names, and school information are processed entirely inside your local browser memory. No data is ever transmitted to external servers or stored remotely.</p>
                </div>

                <div className="faq-item">
                  <h4>💾 Will I lose school information when closing the browser tab?</h4>
                  <p>Your <strong>School Information</strong> (School Name, Region, Division, District, Logo, and Signatories) and selected <strong>Theme</strong> are automatically saved in your browser&apos;s local storage so you don&apos;t have to re-enter school data for every student.</p>
                </div>

                <div className="faq-item">
                  <h4>📱 Is there QR Code or Barcode support?</h4>
                  <p>Yes! The back side of the card automatically generates a scannable Barcode and QR Code based on the student&apos;s LRN for quick attendance or library verification.</p>
                </div>

                <div className="faq-item">
                  <h4>⌨️ Useful Keyboard Shortcuts</h4>
                  <div className="shortcuts-box">
                    <div className="shortcut-row"><kbd>?</kbd> <span>Open this Help & How-To guide</span></div>
                    <div className="shortcut-row"><kbd>Esc</kbd> <span>Close active modal dialog</span></div>
                  </div>
                </div>

                <div className="faq-item">
                  <h4>👨‍💻 About the Developer & Copyright</h4>
                  <p>
                    Copyright &copy; {new Date().getFullYear()}{" "}
                    <a
                      href="https://www.facebook.com/roel.damalerio.2025"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#2563eb", fontWeight: 600, textDecoration: "underline" }}
                    >
                      Roel G Damalerio
                    </a>
                    . All Rights Reserved. School ID Maker is 100% free for educational and administrative use — feel free to donate or support!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer help-modal-footer">
          <div className="help-modal-shortcut-tip">
            <span>Press <kbd>Esc</kbd> or click outside to close</span>
          </div>
          <button className="modal-save-btn help-gotit-btn" onClick={onClose}>
            Got It! Start Creating
          </button>
        </div>
      </div>
    </div>
  );
}
