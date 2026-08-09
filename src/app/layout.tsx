import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "School ID Maker — Free Student ID Card Generator",
  description:
    "Generate professional school identification cards for students. Upload photos, customize themes, and export to PDF. Free, no signup required. Built for DepEd Philippines schools.",
  keywords: ["school ID", "student ID card", "ID generator", "DepEd", "Philippines", "school identification"],
  openGraph: {
    title: "School ID Maker",
    description: "Free student ID card generator with photo enhancement and PDF export",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
