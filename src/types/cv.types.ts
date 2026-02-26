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
  lastName?: string;
  title?: string;
  email?: string;
  phone?: string;
  address?: string;
  summary?: string;
}

/* =========================
   EXPERIENCE
========================= */
export interface CVExperience {
  id: ID;
  company: string;
  position?: string;
  startDate?: DateString;
  endDate?: DateString;
  description?: string;
}

/* =========================
   EDUCATION
========================= */
export interface CVEducation {
  id: ID;
  school: string;
  department: string;
  startDate?: DateString;
  endDate?: DateString;
  grade?: string;           // artık opsiyonel
  description?: string;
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
  level?: string;
}

/* =========================
   CERTIFICATES
========================= */
export interface CVCertificate {
  id: ID;
  title: string;
  issuer?: string;
  year?: string;
}

/* =========================
   REFERENCES
========================= */
export interface CVReference {
  id: ID;
  name: string;
  company?: string;
  position?: string;        // artık opsiyonel
  contact?: string;
}

/* =========================
   PORTFOLIO
========================= */
export interface CVPortfolioItem {
  id: ID;
  name?: string;
  link?: string;            // artık opsiyonel
}

/* =========================
   PROJECTS
========================= */
export interface CVProject {
  id: ID;
  title?: string;           // artık opsiyonel
  description?: string;
}

/* =========================
   EXTRAS
========================= */
export interface CVExtra {
  id: ID;
  title: string;
  value: string;
}

/* =========================
   WORK PREFERENCES
========================= */
export interface CVWorkPreferences {
  workType?: string;
  expectedSalary?: string;
}

/* =========================
   LICENSES
========================= */
export type CVLicense = string;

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
  certificates?: CVCertificate[];
  references?: CVReference[];
  projects?: CVProject[];
  portfolio?: CVPortfolioItem[];
  extras?: CVExtra[];
  licenses?: CVLicense[];
  workPreferences?: CVWorkPreferences;
  template: CVTemplate;
}