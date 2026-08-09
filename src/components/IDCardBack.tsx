"use client";

import { forwardRef } from "react";
import { Theme, SchoolData, StudentData } from "@/config/config";

interface IDCardBackProps {
  theme: Theme;
  schoolData: SchoolData;
  studentData: StudentData;
}

const IDCardBack = forwardRef<HTMLDivElement, IDCardBackProps>(
  ({ theme, schoolData, studentData }, ref) => {
    return (
      <div
        ref={ref}
        className="id-card id-card-back"
        style={{ backgroundColor: theme.background, color: theme.text }}
      >
        {/* Emergency Contact Header */}
        <div className="back-header">
          <p className="emergency-title" style={{ color: theme.accent }}>
            In case of emergency<br />please contact:
          </p>
        </div>

        {/* Contact Fields */}
        <div className="id-fields back-fields">
          <div className="id-field">
            <div className="field-value-box" style={{ borderColor: theme.primary }}>
              {studentData.parentGuardian || "\u00A0"}
            </div>
            <span className="field-label" style={{ color: theme.primary }}>PARENT/GUARDIAN</span>
          </div>
          <div className="id-field">
            <div className="field-value-box" style={{ borderColor: theme.primary }}>
              {studentData.contactNumber || "\u00A0"}
            </div>
            <span className="field-label" style={{ color: theme.primary }}>CONTACT NUMBER</span>
          </div>
          <div className="id-field">
            <div className="field-value-box" style={{ borderColor: theme.primary }}>
              {studentData.address || "\u00A0"}
            </div>
            <span className="field-label" style={{ color: theme.primary }}>ADDRESS</span>
          </div>
        </div>

        {/* Important Notice */}
        <div className="important-notice">
          <p className="notice-title" style={{ color: theme.primary }}>IMPORTANT</p>
          <p className="notice-text">
            This card is non-transferrable. It must be worn at all times while inside the school premises.
          </p>
        </div>

        {/* Signatures */}
        <div className="signatures">
          {schoolData.adviserName && (
            <div className="signature-block">
              <p className="signature-name" style={{ color: theme.primary }}>
                {schoolData.adviserName}
              </p>
              <p className="signature-title">{schoolData.adviserTitle || "ADVISER"}</p>
            </div>
          )}
          {schoolData.headTeacherName && (
            <div className="signature-block">
              <p className="signature-name" style={{ color: theme.primary }}>
                {schoolData.headTeacherName}
              </p>
              <p className="signature-title">{schoolData.headTeacherTitle || "HEAD TEACHER"}</p>
            </div>
          )}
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

IDCardBack.displayName = "IDCardBack";

export default IDCardBack;
