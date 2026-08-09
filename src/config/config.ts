export interface Theme {
  name: string;
  primary: string;
  accent: string;
  background: string;
  text: string;
  headerText: string;
}

export const THEMES: Theme[] = [
  { name: "Classic DepEd", primary: "#2E7D32", accent: "#DAA520", background: "#FFF8E7", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Royal Blue", primary: "#1A237E", accent: "#C0C0C0", background: "#FFFFFF", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Maroon Pride", primary: "#800000", accent: "#FFD700", background: "#FFFFF0", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Ocean Teal", primary: "#00695C", accent: "#FF7043", background: "#E0F7FA", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Sunset", primary: "#BF360C", accent: "#FFB300", background: "#FFF3E0", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Forest", primary: "#1B5E20", accent: "#8D6E63", background: "#E8F5E9", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Violet", primary: "#4A148C", accent: "#F48FB1", background: "#F3E5F5", text: "#1a1a1a", headerText: "#ffffff" },
  { name: "Slate", primary: "#37474F", accent: "#00BCD4", background: "#ECEFF1", text: "#1a1a1a", headerText: "#ffffff" },
];

export interface SchoolData {
  schoolName: string;
  region: string;
  division: string;
  district: string;
  schoolYear: string;
  adviserName: string;
  adviserTitle: string;
  headTeacherName: string;
  headTeacherTitle: string;
  schoolLogo: string | null;
}

export interface StudentData {
  photo: string | null;
  lrn: string;
  name: string;
  gradeSection: string;
  parentGuardian: string;
  contactNumber: string;
  address: string;
}

const currentYear = new Date().getFullYear();
const nextYear = currentYear + 1;

export const DEFAULT_SCHOOL_DATA: SchoolData = {
  schoolName: "Poblacion Doz Elementary School",
  region: "Caraga Administrative Region",
  division: "Division of Agusan del Norte",
  district: "R.T.R District",
  schoolYear: `${currentYear} - ${nextYear}`,
  adviserName: "",
  adviserTitle: "",
  headTeacherName: "ARLENE D. AUNZO",
  headTeacherTitle: "HEAD TEACHER III",
  schoolLogo: "/school-logo.png",
};

export const DEFAULT_STUDENT_DATA: StudentData = {
  photo: null,
  lrn: "",
  name: "",
  gradeSection: "",
  parentGuardian: "",
  contactNumber: "",
  address: "",
};
