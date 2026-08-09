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

const STORAGE_KEY_SCHOOL = "school-id-maker-school";
const STORAGE_KEY_THEME = "school-id-maker-theme";

export default function Home() {
  const [schoolData, setSchoolData] = useState<SchoolData>(DEFAULT_SCHOOL_DATA);
  const [studentData, setStudentData] = useState<StudentData>(DEFAULT_STUDENT_DATA);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(THEMES[0]);
  const [isLoaded, setIsLoaded] = useState(false);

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

  // Save school data to localStorage on change
  const handleSchoolDataChange = useCallback((data: SchoolData) => {
    setSchoolData(data);
    try {
      localStorage.setItem(STORAGE_KEY_SCHOOL, JSON.stringify(data));
    } catch {
      // Ignore
    }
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
        <ThemeSelector selectedTheme={selectedTheme} onThemeChange={handleThemeChange} />
      </header>

      {/* Main Content — Split Layout */}
      <main className="main-content">
        <div className="panel-left" id="form-section">
          <IDForm
            schoolData={schoolData}
            studentData={studentData}
            onSchoolDataChange={handleSchoolDataChange}
            onStudentDataChange={setStudentData}
            onClearStudent={handleClearStudent}
          />
        </div>
        <div className="panel-right" id="preview-section">
          <CardPreview
            theme={selectedTheme}
            schoolData={schoolData}
            studentData={studentData}
          />
        </div>
      </main>

      {/* Floating Scroll Button for Mobile */}
      <FloatingScrollButton />

      {/* Footer */}
      <footer className="app-footer">
        <p>School ID Maker &bull; Free tool for generating student identification cards</p>
      </footer>
    </div>
  );
}
