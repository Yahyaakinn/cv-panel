 /* =========================
   COMMON
========================= */

export type ID = string;
export type DateString = string;

/* =========================
   PERSONAL
========================= */

export interface CVPersonal {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
}

/* =========================
   EXPERIENCE
========================= */

export interface CVExperience {
  id: ID;
  company: string;
  position: string;
  startDate: DateString;
  endDate?: DateString;
  description: string;
}

/* =========================
   EDUCATION
========================= */

export interface CVEducation {
  id: ID;
  school: string;
  department: string;
  startDate: DateString;
  endDate?: DateString;
}

/* =========================
   SKILLS
========================= */

export interface CVSkill {
  id: ID;
  name: string;
  level?: string;
}

/* =========================
   LANGUAGES
========================= */

export interface CVLanguage {
  id: ID;
  name: string;
  level: string;
}

/* =========================
   CERTIFICATES
========================= */

export interface CVCertificate {
  id: ID;
  title: string;
  issuer: string;
  year: string;
}

/* =========================
   REFERENCES
========================= */

export interface CVReference {
  id: ID;
  name: string;
  company: string;
  contact: string;
}

/* =========================
   TEMPLATE
========================= */

export type CVTemplate =
  | "modern"
  | "minimal"
  | "dark"
  | "corporate"
  | "creative"
  | "elegant";

/* =========================
   ROOT CV
========================= */

export interface CVData {
  personal: CVPersonal;
  experience: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  languages: CVLanguage[];
  certificates: CVCertificate[];
  references: CVReference[];
  template: CVTemplate;
}