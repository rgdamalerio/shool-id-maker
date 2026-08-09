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
        className="id-card id-card-portrait id-card-back-portrait"
        style={{ backgroundColor: theme.background, color: theme.text }}
      >
        {/* Emergency Contact Header */}
        <div
          className="id-card-header-portrait back-header-portrait"
          style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary}e6)` }}
        >
          <p className="emergency-title-portrait">
            In case of emergency<br />please contact:
          </p>
          <div className="header-gold-wave">
            <svg viewBox="0 0 500 60" preserveAspectRatio="none" className="wave-svg">
              <path
                d="M0,20 C150,55 350,5 500,40 L500,60 L0,60 Z"
                fill={theme.accent || "#DAA520"}
                opacity="0.85"
              />
              <path
                d="M0,35 C200,5 380,55 500,25 L500,60 L0,60 Z"
                fill="#FFF8E7"
              />
            </svg>
          </div>
        </div>

        {/* Contact Fields */}
        <div className="id-card-body-portrait back-body-portrait">
          <div className="id-fields-portrait">
            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.parentGuardian || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>PARENT/GUARDIAN</span>
            </div>

            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.contactNumber || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>CONTACT NUMBER</span>
            </div>

            <div className="id-field-portrait">
              <div className="field-value-box-portrait" style={{ borderColor: theme.primary }}>
                {studentData.address || "\u00A0"}
              </div>
              <span className="field-label-portrait" style={{ color: theme.primary }}>ADDRESS</span>
            </div>
          </div>

          {/* Important Notice */}
          <div className="important-notice-portrait">
            <p className="notice-title-portrait" style={{ color: theme.primary }}>IMPORTANT</p>
            <p className="notice-text-portrait">
              This card is non-transferrable. It must be worn at all times while inside the school premises.
            </p>
          </div>

          {/* Signatures */}
          <div className="signatures-portrait">
            {schoolData.adviserName && (
              <div className="signature-block-portrait">
                <p className="signature-name-portrait" style={{ color: theme.primary }}>
                  {schoolData.adviserName.toUpperCase()}
                </p>
                <p className="signature-title-portrait">
                  {(schoolData.adviserTitle || "ADVISER").toUpperCase()}
                </p>
              </div>
            )}
            {schoolData.headTeacherName && (
              <div className="signature-block-portrait">
                <p className="signature-name-portrait" style={{ color: theme.primary }}>
                  {schoolData.headTeacherName.toUpperCase()}
                </p>
                <p className="signature-title-portrait">
                  {(schoolData.headTeacherTitle || "HEAD TEACHER III").toUpperCase()}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Footer Ribbon */}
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

IDCardBack.displayName = "IDCardBack";

export default IDCardBack;
