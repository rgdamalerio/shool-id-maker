import { SchoolData, StudentData } from "@/config/config";

export interface ValidationResult {
  isValid: boolean;
  missingFields: { key: string; label: string }[];
}

export function validateSchoolAndStudentForm(
  schoolData: SchoolData,
  studentData: StudentData
): ValidationResult {
  const missing: { key: string; label: string }[] = [];

  // School Information
  if (!schoolData.schoolName?.trim()) {
    missing.push({ key: "schoolName", label: "School Name" });
  }
  if (!schoolData.region?.trim()) {
    missing.push({ key: "region", label: "Region" });
  }
  if (!schoolData.division?.trim()) {
    missing.push({ key: "division", label: "Division" });
  }
  if (!schoolData.district?.trim()) {
    missing.push({ key: "district", label: "District" });
  }
  if (!schoolData.schoolYear?.trim()) {
    missing.push({ key: "schoolYear", label: "School Year" });
  }
  if (!schoolData.schoolLogo) {
    missing.push({ key: "schoolLogo", label: "School Logo" });
  }
  if (!schoolData.adviserName?.trim()) {
    missing.push({ key: "adviserName", label: "Adviser Name" });
  }
  if (!schoolData.adviserTitle?.trim()) {
    missing.push({ key: "adviserTitle", label: "Adviser Title" });
  }
  if (!schoolData.headTeacherName?.trim()) {
    missing.push({ key: "headTeacherName", label: "Head Teacher / Principal Name" });
  }
  if (!schoolData.headTeacherTitle?.trim()) {
    missing.push({ key: "headTeacherTitle", label: "Head Teacher Title" });
  }

  // Student Information
  if (!studentData.photo) {
    missing.push({ key: "photo", label: "Student Photo" });
  }
  if (!studentData.lrn?.trim()) {
    missing.push({ key: "lrn", label: "LRN (Learner Reference Number)" });
  }
  if (!studentData.name?.trim()) {
    missing.push({ key: "name", label: "Student Name" });
  }
  if (!studentData.gradeSection?.trim()) {
    missing.push({ key: "gradeSection", label: "Grade & Section" });
  }
  if (!studentData.parentGuardian?.trim()) {
    missing.push({ key: "parentGuardian", label: "Parent / Guardian Name" });
  }
  if (!studentData.contactNumber?.trim()) {
    missing.push({ key: "contactNumber", label: "Contact Number" });
  }
  if (!studentData.address?.trim()) {
    missing.push({ key: "address", label: "Address" });
  }

  return {
    isValid: missing.length === 0,
    missingFields: missing,
  };
}
