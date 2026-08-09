"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Theme,
  THEMES,
  SchoolData,
  StudentData,
  DEFAULT_SCHOOL_DATA,
  DEFAULT_STUDENT_DATA,
} from "@/config/config";
import ThemeSelector from "@/components/ThemeSelector";
import IDForm from "@/components/IDForm";
import CardPreview from "@/components/CardPreview";
import FloatingScrollButton from "@/components/FloatingScrollButton";
import HelpModal from "@/components/HelpModal";

const STORAGE_KEY_SCHOOL = "school-id-maker-school";
const STORAGE_KEY_THEME = "school-id-maker-theme";

export default function Home() {
  const [schoolData, setSchoolData] = useState<SchoolData>(DEFAULT_SCHOOL_DATA);
  const [studentData, setStudentData] = useState<StudentData>(DEFAULT_STUDENT_DATA);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Keyboard shortcut listener for '?' key to open Help Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing inside an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }
      if (e.key === "?") {
        e.preventDefault();
        setIsHelpOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedSchool = localStorage.getItem(STORAGE_KEY_SCHOOL);
      if (savedSchool) {
        const parsed = JSON.parse(savedSchool);
        setSchoolData({
          ...DEFAULT_SCHOOL_DATA,
          ...parsed,
          schoolName: parsed.schoolName || DEFAULT_SCHOOL_DATA.schoolName,
          region: parsed.region || DEFAULT_SCHOOL_DATA.region,
          division: parsed.division || DEFAULT_SCHOOL_DATA.division,
          district: parsed.district || DEFAULT_SCHOOL_DATA.district,
          schoolYear: parsed.schoolYear || DEFAULT_SCHOOL_DATA.schoolYear,
          adviserName: parsed.adviserName || "",
          adviserTitle: parsed.adviserTitle || "",
          headTeacherName: parsed.headTeacherName || DEFAULT_SCHOOL_DATA.headTeacherName,
          headTeacherTitle: parsed.headTeacherTitle || DEFAULT_SCHOOL_DATA.headTeacherTitle,
          schoolLogo:
            !parsed.schoolLogo || parsed.schoolLogo === "/school-logo.png"
              ? DEFAULT_SCHOOL_DATA.schoolLogo
              : parsed.schoolLogo,
        });
      }

      const savedThemeName = localStorage.getItem(STORAGE_KEY_THEME);
      if (savedThemeName) {
        const found = THEMES.find((t) => t.name === savedThemeName);
        if (found) setSelectedTheme(found);
      }
    } catch {
      // Ignore localStorage errors
    }
    setIsLoaded(true);
  }, []);

  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({});

  const handleClearFieldError = useCallback((fieldKey: string) => {
    setValidationErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  }, []);

  const handleSchoolDataChange = useCallback((data: SchoolData) => {
    setSchoolData(data);
    try {
      localStorage.setItem(STORAGE_KEY_SCHOOL, JSON.stringify(data));
    } catch {
      // Ignore
    }
  }, []);

  const handleStudentDataChange = useCallback((data: StudentData) => {
    setStudentData(data);
  }, []);

  // Save theme to localStorage on change
  const handleThemeChange = useCallback((theme: Theme) => {
    setSelectedTheme(theme);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme.name);
    } catch {
      // Ignore
    }
  }, []);

  const handleClearStudent = useCallback(() => {
    setStudentData(DEFAULT_STUDENT_DATA);
    setValidationErrors({});
  }, []);

  // Prevent flash of default content before localStorage loads
  if (!isLoaded) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Loading School ID Maker...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2v-5" />
            </svg>
          </div>
          <div>
            <h1>School ID Maker</h1>
            <p className="brand-tagline">Generate professional student ID cards</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="help-trigger-btn"
            onClick={() => setIsHelpOpen(true)}
            title="How to Use & Help Guide (Press ?)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>How to Use</span>
          </button>
          <ThemeSelector selectedTheme={selectedTheme} onThemeChange={handleThemeChange} />
        </div>
      </header>

      {/* Main Content — Split Layout */}
      <main className="main-content">
        <div className="panel-left" id="form-section">
          <IDForm
            schoolData={schoolData}
            studentData={studentData}
            validationErrors={validationErrors}
            onSchoolDataChange={handleSchoolDataChange}
            onStudentDataChange={handleStudentDataChange}
            onClearStudent={handleClearStudent}
            onClearFieldError={handleClearFieldError}
          />
        </div>
        <div className="panel-right" id="preview-section">
          <CardPreview
            theme={selectedTheme}
            schoolData={schoolData}
            studentData={studentData}
            setValidationErrors={setValidationErrors}
          />
        </div>
      </main>

      {/* Floating Scroll Button for Mobile */}
      <FloatingScrollButton />

      {/* Help / How-To Modal */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Copyright &copy; {new Date().getFullYear()}{" "}
          <a
            href="https://www.facebook.com/roel.damalerio.2025"
            target="_blank"
            rel="noopener noreferrer"
          >
            Roel G Damalerio
          </a>
          . All Rights Reserved. &bull; School ID Maker is 100% Free &mdash; Feel free to donate!
        </p>
      </footer>
    </div>
  );
}
