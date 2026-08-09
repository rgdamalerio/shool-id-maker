"use client";

import { useRef, useState } from "react";
import { SchoolData, StudentData } from "@/config/config";
import { enhanceImage, removeImageWhiteBackground } from "@/utils/imageEnhancer";
import ImageEditorModal from "./ImageEditorModal";

interface IDFormProps {
  schoolData: SchoolData;
  studentData: StudentData;
  onSchoolDataChange: (data: SchoolData) => void;
  onStudentDataChange: (data: StudentData) => void;
  onClearStudent: () => void;
}

export default function IDForm({
  schoolData,
  studentData,
  onSchoolDataChange,
  onStudentDataChange,
  onClearStudent,
}: IDFormProps) {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleSchoolChange = (field: keyof SchoolData, value: string) => {
    onSchoolDataChange({ ...schoolData, [field]: value });
  };

  const handleStudentChange = (field: keyof StudentData, value: string) => {
    onStudentDataChange({ ...studentData, [field]: value });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      try {
        const transparentLogo = await removeImageWhiteBackground(dataUrl);
        onSchoolDataChange({ ...schoolData, schoolLogo: transparentLogo });
      } catch {
        onSchoolDataChange({ ...schoolData, schoolLogo: dataUrl });
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      try {
        const enhanced = await enhanceImage(dataUrl);
        onStudentDataChange({ ...studentData, photo: enhanced });
      } catch {
        onStudentDataChange({ ...studentData, photo: dataUrl });
      }
      setIsEditorOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const handleEditedPhotoSave = (editedDataUrl: string) => {
    onStudentDataChange({ ...studentData, photo: editedDataUrl });
  };

  return (
    <div className="id-form">
      {/* School Info Section */}
      <details className="form-section" open>
        <summary className="form-section-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          School Information
        </summary>

        <div className="form-fields">
          <div className="form-group">
            <label htmlFor="schoolName">School Name</label>
            <input
              id="schoolName"
              type="text"
              placeholder="e.g. Pobalete 002 Elementary School"
              value={schoolData.schoolName}
              onChange={(e) => handleSchoolChange("schoolName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="region">Region</label>
            <input
              id="region"
              type="text"
              placeholder="e.g. CARAGA Administrative Region"
              value={schoolData.region}
              onChange={(e) => handleSchoolChange("region", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="division">Division</label>
            <input
              id="division"
              type="text"
              placeholder="e.g. Division of Agusan del Norte"
              value={schoolData.division}
              onChange={(e) => handleSchoolChange("division", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="district">District</label>
            <input
              id="district"
              type="text"
              placeholder="e.g. RTR District"
              value={schoolData.district}
              onChange={(e) => handleSchoolChange("district", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="schoolYear">School Year</label>
            <input
              id="schoolYear"
              type="text"
              placeholder="e.g. S.Y. 2025-2026"
              value={schoolData.schoolYear}
              onChange={(e) => handleSchoolChange("schoolYear", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>School Logo</label>
            <div className="upload-area" onClick={() => logoInputRef.current?.click()}>
              {schoolData.schoolLogo ? (
                <img src={schoolData.schoolLogo} alt="School Logo" className="upload-preview-small" />
              ) : (
                <div className="upload-placeholder">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Upload Logo</span>
                </div>
              )}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                hidden
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="adviserName">Adviser Name</label>
              <input
                id="adviserName"
                type="text"
                placeholder="Enter Adviser Name (Optional)"
                value={schoolData.adviserName}
                onChange={(e) => handleSchoolChange("adviserName", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="adviserTitle">Adviser Title</label>
              <input
                id="adviserTitle"
                type="text"
                placeholder="e.g. ADVISER"
                value={schoolData.adviserTitle}
                onChange={(e) => handleSchoolChange("adviserTitle", e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="headTeacherName">Head Teacher Name</label>
              <input
                id="headTeacherName"
                type="text"
                placeholder="e.g. ARLENE D."
                value={schoolData.headTeacherName}
                onChange={(e) => handleSchoolChange("headTeacherName", e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="headTeacherTitle">Head Teacher Title</label>
              <input
                id="headTeacherTitle"
                type="text"
                placeholder="e.g. HEAD TEACHER III"
                value={schoolData.headTeacherTitle}
                onChange={(e) => handleSchoolChange("headTeacherTitle", e.target.value)}
              />
            </div>
          </div>
        </div>
      </details>

      {/* Student Info Section */}
      <div className="form-section">
        <div className="form-section-header student-header">
          <div className="header-left">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Student Information
          </div>
          <button className="clear-btn" onClick={onClearStudent} title="Clear student info">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
            Clear
          </button>
        </div>

        <div className="form-fields">
          <div className="form-group">
            <label>Student Photo</label>
            <div className="photo-upload-wrapper">
              <div className="upload-area photo-upload" onClick={() => photoInputRef.current?.click()}>
                {studentData.photo ? (
                  <img src={studentData.photo} alt="Student" className="upload-preview-photo" />
                ) : (
                  <div className="upload-placeholder">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Upload Student Photo</span>
                    <small>Auto-enhanced on upload</small>
                  </div>
                )}
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  hidden
                />
              </div>

              {studentData.photo && (
                <div className="photo-action-buttons">
                  <button
                    type="button"
                    className="photo-action-btn edit"
                    onClick={() => setIsEditorOpen(true)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    Edit / Crop Photo
                  </button>

                  <button
                    type="button"
                    className="photo-action-btn change"
                    onClick={() => photoInputRef.current?.click()}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21.5 2v6h-6" />
                      <path d="M21.34 15.57a10 10 0 1 1-.57-8.38L21.5 8" />
                    </svg>
                    Change Photo
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="lrn">LRN (Learner Reference Number)</label>
            <input
              id="lrn"
              type="text"
              placeholder="Enter LRN"
              value={studentData.lrn}
              onChange={(e) => handleStudentChange("lrn", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              type="text"
              placeholder="Full Name"
              value={studentData.name}
              onChange={(e) => handleStudentChange("name", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="gradeSection">Grade & Section</label>
            <input
              id="gradeSection"
              type="text"
              placeholder="e.g. Grade 6 - Rose"
              value={studentData.gradeSection}
              onChange={(e) => handleStudentChange("gradeSection", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="parentGuardian">Parent / Guardian</label>
            <input
              id="parentGuardian"
              type="text"
              placeholder="Parent or Guardian Name"
              value={studentData.parentGuardian}
              onChange={(e) => handleStudentChange("parentGuardian", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contactNumber">Contact Number</label>
            <input
              id="contactNumber"
              type="text"
              placeholder="e.g. 09XX-XXX-XXXX"
              value={studentData.contactNumber}
              onChange={(e) => handleStudentChange("contactNumber", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              type="text"
              placeholder="Complete Address"
              value={studentData.address}
              onChange={(e) => handleStudentChange("address", e.target.value)}
            />
          </div>
        </div>
      </div>

      {studentData.photo && (
        <ImageEditorModal
          imageSrc={studentData.photo}
          isOpen={isEditorOpen}
          onClose={() => setIsEditorOpen(false)}
          onSave={handleEditedPhotoSave}
        />
      )}
    </div>
  );
}
