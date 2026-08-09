"use client";

import { Theme, THEMES } from "@/config/config";

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export default function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="theme-selector">
      <span className="theme-label">Theme:</span>
      <div className="theme-swatches">
        {THEMES.map((theme) => (
          <button
            key={theme.name}
            className={`theme-swatch ${selectedTheme.name === theme.name ? "active" : ""}`}
            onClick={() => onThemeChange(theme)}
            title={theme.name}
            aria-label={`Select ${theme.name} theme`}
            style={{
              background: `linear-gradient(135deg, ${theme.primary} 50%, ${theme.accent} 50%)`,
            }}
          >
            {selectedTheme.name === theme.name && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
