# 🪪 School ID Maker

> **Generate professional, print-ready student identification cards directly in your browser.**

School ID Maker is a free, modern, privacy-focused web application designed to help school administrators, teachers, and staff quickly create, customize, enhance, and export student ID cards with dual-sided previews, auto background removal, and standard CR80 PVC printing support.

> 📌 **Note**: The default configuration and school details of this project are set for **Poblacion Doz Elementary School**, but the application is **100% free to update, customize, and configure** according to your school's specific needs.

---

## ✨ Key Features

- **⚡ Real-Time Live Preview**: Dual-sided (Front & Back) card rendering that updates instantly as you type student & school details.
- **🎨 8 Preset Color Themes**: Includes DepEd Blue, Emerald Green, Royal Gold, Crimson, Maroon, Purple, Navy, and Slate themes.
- **🖼️ Built-in Image Enhancer & Editor**:
  - Automatic white background removal for student photos & school logos.
  - Interactive crop, zoom (default 30%), pan, 90° rotation, brightness, and contrast controls.
- **🖨️ High-DPI Printing & PDF/PNG Export**:
  - Export single or dual-sided ID cards as high-resolution PNG images.
  - Export print-ready PDFs sized to standard **CR80 PVC card dimensions** (3.375" × 2.125" / 85.6mm × 53.9mm).
  - Browser print mode (`window.print()`) with uniform scaling optimized for glossy photo paper & laminating pouches.
- **🔒 100% Client-Side Privacy**: All student data and photo processing happen strictly inside your browser. No photos or personal information are uploaded to external servers.
- **💾 Local Storage Auto-Save**: Automatically remembers school information (name, region, division, district, logo, and signatories) so you don't re-type data for every student.
- **✅ Smart Form Validation & Tooltips**: Highlights missing required fields with visual red borders and inline tooltip error badges before allowing print or export actions.
- **❓ Interactive How-To / Help Guide**: Built-in tabbed guide accessible via header button or pressing the `?` key (`Esc` to close).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling**: Vanilla CSS3 (Custom Glassmorphism Design System & CSS Variables)
- **Libraries**:
  - `html-to-image`: Canvas rendering & high-res image export
  - `jspdf`: High-resolution PDF document generation

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or higher, recommended v22.x) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/rgdamalerio/shool-id-maker.git
   cd shool-id-maker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to start using the app.

---

## 📐 Card Sizing & Printing Specifications

| Property | Standard Value |
| :--- | :--- |
| **Card Standard** | CR80 (Standard Credit / PVC Card Size) |
| **Physical Dimensions** | `3.375 in × 2.125 in` (`85.6 mm × 53.9 mm`) |
| **Print Output Resolution** | `300 DPI` (High Clarity) |
| **Recommended Paper** | Glossy Photo Paper (200-250 gsm) or Printable PVC Sheets |
| **Printer Scale Setting** | **100% / Actual Size** (Do *not* fit to page) |

---

## 📁 Project Structure

```text
school-id-maker/
├── src/
│   ├── app/
│   │   ├── globals.css         # Main design system, theme variables & print CSS
│   │   ├── layout.tsx          # Root HTML layout & Google Fonts
│   │   └── page.tsx            # Main application page & state coordinator
│   ├── components/
│   │   ├── CardPreview.tsx     # Front & Back card viewport & export toolbar
│   │   ├── IDCardFront.tsx     # Front card layout component
│   │   ├── IDCardBack.tsx      # Back card layout component (Emergency contact & signatures)
│   │   ├── IDForm.tsx          # Input form with inline tooltip validation
│   │   ├── ImageEditorModal.tsx# Photo cropping, enhancement & rotation modal
│   │   ├── HelpModal.tsx       # Tabbed How-To guide & FAQ modal
│   │   ├── ThemeSelector.tsx   # Preset color theme dropdown
│   │   └── FloatingScrollButton.tsx # Mobile scroll navigation helper
│   ├── config/
│   │   └── config.ts           # Preset themes & default school/student data models
│   └── utils/
│       ├── imageEnhancer.ts    # Auto background remover & canvas image enhancer
│       ├── pdfExporter.ts      # PDF document compiler & PNG downloader
│       └── validation.ts       # Form validation helper for required fields
├── public/                     # Default assets (school logo, DepEd logo)
└── README.md
```

---

## 📄 License & Copyright

Copyright &copy; 2026 **[Roel G Damalerio](https://www.facebook.com/roel.damalerio.2025)**. All Rights Reserved.

Designed and developed by **Roel G Damalerio**. School ID Maker is **100% Free** for educational and administrative use — feel free to support or donate!

---

*For support, inquiries, donations, or feedback, feel free to reach out via [Facebook](https://www.facebook.com/roel.damalerio.2025).*
