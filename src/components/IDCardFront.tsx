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
    return (
      <div
        ref={ref}
        className="id-card"
        style={{ backgroundColor: theme.background, color: theme.text }}
      >
        {/* Header Band */}
        <div
          className="id-card-header"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary}dd)`, color: theme.headerText }}
        >
          <div className="header-content">
            {schoolData.schoolLogo && (
              <img src={schoolData.schoolLogo} alt="School Logo" className="school-logo" />
            )}
            <div className="header-text">
              <p className="header-line republic">Republic of the Philippines</p>
              <p className="header-line department">Department of Education</p>
              {schoolData.region && <p className="header-line region">{schoolData.region}</p>}
              {schoolData.division && <p className="header-line division">{schoolData.division}</p>}
              {schoolData.district && <p className="header-line district">{schoolData.district}</p>}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="id-card-body">
          <div className="body-top-row">
            <div className="photo-box">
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
            <div className="body-right">
              <img src="/deped-logo.png" alt="DepEd" className="deped-logo" />
              {schoolData.schoolYear && (
                <p className="school-year" style={{ color: theme.text }}>
                  {schoolData.schoolYear}
                </p>
              )}
            </div>
          </div>

          {/* Fields */}
          <div className="id-fields">
            <div className="id-field">
              <div className="field-value-box" style={{ borderColor: theme.primary }}>
                {studentData.lrn || "\u00A0"}
              </div>
              <span className="field-label" style={{ color: theme.primary }}>LRN</span>
            </div>
            <div className="id-field">
              <div className="field-value-box" style={{ borderColor: theme.primary }}>
                {studentData.name || "\u00A0"}
              </div>
              <span className="field-label" style={{ color: theme.primary }}>NAME</span>
            </div>
            <div className="id-field">
              <div className="field-value-box" style={{ borderColor: theme.primary }}>
                {studentData.gradeSection || "\u00A0"}
              </div>
              <span className="field-label" style={{ color: theme.primary }}>GRADE & SECTION</span>
            </div>
          </div>
        </div>

        {/* Decorative Footer Ribbon */}
        <div className="id-card-ribbon">
          <div className="ribbon-wave" style={{ background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent}88, transparent)` }} />
          <div className="ribbon-wave-2" style={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.primary}88, transparent)` }} />
        </div>
      </div>
    );
  }
);

IDCardFront.displayName = "IDCardFront";

export default IDCardFront;
