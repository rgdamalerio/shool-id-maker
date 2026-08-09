"use client";

import { forwardRef } from "react";
import { Theme, SchoolData, StudentData } from "@/config/config";

interface IDCardFrontProps {
  theme: Theme;
  schoolData: SchoolData;
  studentData: StudentData;
}

const IDCardFront = forwardRef<HTMLDivElement, IDCardFrontProps>(
  ({ theme, schoolData, studentData }, ref) => {
    // Format School Year into "S.Y. XXXX-YYYY" format
    const formatSchoolYear = (sy: string) => {
      if (!sy) return null;
      const clean = sy.replace(/^S\.?Y\.?\s*/i, "").trim();
      const parts = clean.split(/[-–—\s]+/);
      if (parts.length >= 2) {
        return (
          <>
            <div>S.Y. {parts[0]}-</div>
            <div>{parts[1]}</div>
          </>
        );
      }
      return <div>S.Y. {clean}</div>;
    };

    return (
      <div
        ref={ref}
        className="id-card id-card-portrait"
        style={{ backgroundColor: theme.background, color: theme.text }}
      >
        {/* Top Header Banner with Gold Curved Wave */}
        <div
          className="id-card-header-portrait"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary}e6)` }}
        >
          <div className="header-content-portrait">
            <div className="school-logo-wrapper">
              {schoolData.schoolLogo && (
                <img src={schoolData.schoolLogo} alt="School Logo" className="school-logo-portrait" />
              )}
            </div>

            <div className="header-text-portrait">
              <p className="header-line republic">Republic of the Philippines</p>
              <p className="header-line department">Department of Education</p>
              {schoolData.region && <p className="header-line region">{schoolData.region}</p>}
              {schoolData.division && <p className="header-line division">{schoolData.division}</p>}
              {schoolData.district && <p className="header-line district">{schoolData.district}</p>}
            </div>
          </div>

          {/* Golden Ribbon Wave */}
          <div className="header-gold-wave">
            <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="wave-svg">
              <path
                d="M 500,0 L 500,100 Q 300,90 200,60 Q 100,30 0,60 L 0,100 Z"
                fill="#FFF8E7"
              />
              <path
                d="M 500,0 Q 380,100 200,50 Q 80,10 0,30 L 0,45 Q 90,20 210,62 Q 390,105 500,15 Z"
                fill={theme.accent || "#DAA520"}
                opacity="0.9"
              />
            </svg>
          </div>
        </div>

        {/* Card Body */}
        <div className="id-card-body-portrait">
          {/* Top Row: Photo Box (Left) & DepEd Logo / School Year (Right) */}
          <div className="body-top-row-portrait">
            <div className="photo-box-portrait" style={{ borderColor: theme.primary }}>
              {studentData.photo ? (
                <img src={studentData.photo} alt="Student" className="student-photo" />
              ) : (
                <div className="photo-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
              )}
            </div>

            <div className="body-right-portrait">
              <img src="/deped-logo.png" alt="DepEd Logo" className="deped-logo-portrait" />
              {schoolData.schoolYear && (
                <div className="school-year-portrait" style={{ color: theme.text }}>
                  {formatSchoolYear(schoolData.schoolYear)}
                </div>
              )}
            </div>
          </div>

          {/* Student Fields */}
          <div className="id-fields-portrait">
            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.lrn || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>LRN</span>
            </div>

            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.name || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>NAME</span>
            </div>

            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.gradeSection || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>GRADE &amp; SECTION</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer Golden Wave Ribbon */}
        <div className="id-card-footer-portrait">
          <div
            className="footer-green-banner"
            style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary}e6)` }}
          >
            <div className="footer-gold-wave">
              <svg viewBox="0 0 500 60" preserveAspectRatio="none" className="wave-svg">
                <path
                  d="M0,0 C150,45 350,5 500,35 L500,0 L0,0 Z"
                  fill={theme.accent || "#DAA520"}
                  opacity="0.85"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

IDCardFront.displayName = "IDCardFront";

export default IDCardFront;
