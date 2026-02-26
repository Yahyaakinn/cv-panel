import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ========= HELPERS ========= */
const uuid = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).substring(2, 11);

/* ========= TYPES ========= */

export interface PersonalInfo {
  fullName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  photo?: string;
}

/* ========= EXPERIENCE ========= */
export interface ExperienceItem {
  id: string;
  company: string;
  position?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

/* ========= EDUCATION ========= */
export interface EducationItem {
  id: string;
  school: string;
  department: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  diplomaGrade?: string; // artık opsiyonel
}

/* ========= CERTIFICATE ========= */
export interface CertificateItem {
  id: string;
  title: string;
  organization?: string;
  year?: string;
}

/* ========= PROJECT ========= */
export interface ProjectItem {
  id: string;
  title?: string;
  description?: string;
  link?: string; // artık opsiyonel
}

/* ========= PORTFOLIO ========= */
export interface PortfolioItem {
  id: string;
  title?: string;
  link?: string; // artık opsiyonel
}

/* ========= REFERENCE ========= */
export interface ReferenceItem {
  id: string;
  name: string;
  company?: string;
  position?: string; // artık opsiyonel
  contact?: string;
}

/* ========= DRIVING LICENSE ========= */
export interface DrivingLicense {
  hasLicense: boolean;
  types: string[];
}

/* ========= MILITARY ========= */
export interface MilitaryService {
  status: "Yapıldı" | "Tecilli" | "Muaf" | "Yapılmadı";
  defermentDate?: string;
  description?: string;
}

/* ========= PREFERENCES ========= */
export interface Preferences {
  workType?: "Remote" | "Hybrid" | "Onsite";
  relocation?: boolean;
  expectedSalary?: string;
  workingHours?: string;
}

/* ========= EXTRA ========= */
export interface ExtraItem {
  id: string;
  title: string;
  value: string;
}

/* ========= LICENSES ========= */
export interface LicenseItem {
  type: string;
  year?: string;
}

/* ========= TEMPLATE ========= */
export type TemplateType =
  | "modern"
  | "minimal"
  | "dark"
  | "elegant"
  | "creative"
  | "corporate"
  | "modernPhotoTop"
  | "classic";

/* ========= STATE ========= */
interface CVState {
  isPremium: boolean;
  setPremium: (v: boolean) => void;

  personal: PersonalInfo;
  about: string;

  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];

  skills: string[];
  languages: string[];
  certificates: CertificateItem[];

  portfolio: PortfolioItem[];
  references: ReferenceItem[];
  drivingLicense: DrivingLicense;
  military: MilitaryService;
  preferences: Preferences;
  extras: ExtraItem[];
  licenses: LicenseItem[];

  workType?: string;
  setWorkType: (v: string) => void;

  template: TemplateType;
  setTemplate: (v: TemplateType) => void;

  setPersonal: (data: Partial<PersonalInfo>) => void;
  setAbout: (v: string) => void;
  setSkills: (v: string[]) => void;
  setLanguages: (v: string[]) => void;

  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;

  addEducation: () => void;
  updateEducation: (id: string, data: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;

  addProject: () => void;
  updateProject: (id: string, data: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;

  addCertificate: () => void;
  updateCertificate: (id: string, data: Partial<CertificateItem>) => void;
  removeCertificate: (id: string) => void;

  addPortfolio: () => void;
  updatePortfolio: (id: string, data: Partial<PortfolioItem>) => void;
  removePortfolio: (id: string) => void;

  addReference: () => void;
  updateReference: (id: string, data: Partial<ReferenceItem>) => void;
  removeReference: (id: string) => void;

  setDrivingLicense: (data: DrivingLicense) => void;
  setMilitary: (data: Partial<MilitaryService>) => void;
  setPreferences: (data: Partial<Preferences>) => void;

  addExtra: () => void;
  updateExtra: (id: string, data: Partial<ExtraItem>) => void;
  removeExtra: (id: string) => void;

  addLicense: (data: LicenseItem) => void;
  removeLicense: (type: string) => void;

  resetCV: () => void;
}

/* ========= INITIAL ========= */
const initialPersonal: PersonalInfo = {
  fullName: "",
  lastName: "",
  title: "",
  email: "",
  phone: "",
  address: "",
  summary: "",
  photo: "",
};

/* ========= STORE ========= */
export const useCVStore = create<CVState>()(
  persist(
    (set) => ({
      isPremium: false,
      setPremium: (v) => set({ isPremium: v }),

      personal: initialPersonal,
      about: "",

      experience: [],
      education: [],
      projects: [],

      skills: [],
      languages: [],
      certificates: [],

      portfolio: [],
      references: [],
      drivingLicense: { hasLicense: false, types: [] },

      military: {
        status: "Yapılmadı",
        defermentDate: "",
        description: "",
      },

      preferences: {},
      extras: [],
      licenses: [],

      workType: "",
      setWorkType: (v) => set({ workType: v }),

      template: "modern",
      setTemplate: (v) => set({ template: v }),

      setPersonal: (data) => set((s) => ({ personal: { ...s.personal, ...data } })),
      setAbout: (v) => set({ about: v }),
      setSkills: (v) => set({ skills: v }),
      setLanguages: (v) => set({ languages: v }),

      addExperience: () =>
        set((s) => ({
          experience: [
            ...s.experience,
            { id: uuid(), company: "", position: "", startDate: "", endDate: "", description: "" },
          ],
        })),
      updateExperience: (id, data) =>
        set((s) => ({ experience: s.experience.map((e) => (e.id === id ? { ...e, ...data } : e)) })),
      removeExperience: (id) =>
        set((s) => ({ experience: s.experience.filter((e) => e.id !== id) })),

      addEducation: () =>
        set((s) => ({
          education: [
            ...s.education,
            { id: uuid(), school: "", department: "", startDate: "", endDate: "", description: "", diplomaGrade: "" },
          ],
        })),
      updateEducation: (id, data) =>
        set((s) => ({ education: s.education.map((e) => (e.id === id ? { ...e, ...data } : e)) })),
      removeEducation: (id) =>
        set((s) => ({ education: s.education.filter((e) => e.id !== id) })),

      addProject: () =>
        set((s) => ({
          projects: [...s.projects, { id: uuid(), title: "", description: "", link: "" }],
        })),
      updateProject: (id, data) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, ...data } : p)) })),
      removeProject: (id) => set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

      addCertificate: () =>
        set((s) => ({
          certificates: [...s.certificates, { id: uuid(), title: "", organization: "", year: "" }],
        })),
      updateCertificate: (id, data) =>
        set((s) => ({ certificates: s.certificates.map((c) => (c.id === id ? { ...c, ...data } : c)) })),
      removeCertificate: (id) =>
        set((s) => ({ certificates: s.certificates.filter((c) => c.id !== id) })),

      addPortfolio: () =>
        set((s) => ({ portfolio: [...s.portfolio, { id: uuid(), title: "", link: "" }] })),
      updatePortfolio: (id, data) =>
        set((s) => ({ portfolio: s.portfolio.map((p) => (p.id === id ? { ...p, ...data } : p)) })),
      removePortfolio: (id) => set((s) => ({ portfolio: s.portfolio.filter((p) => p.id !== id) })),

      addReference: () =>
        set((s) => ({ references: [{ id: uuid(), name: "", company: "", position: "", contact: "" }, ...s.references] })),
      updateReference: (id, data) =>
        set((s) => ({ references: s.references.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
      removeReference: (id) =>
        set((s) => ({ references: s.references.filter((r) => r.id !== id) })),

      setDrivingLicense: (data) => set({ drivingLicense: data }),
      setMilitary: (data) => set((s) => ({ military: { ...s.military, ...data } })),
      setPreferences: (data) => set((s) => ({ preferences: { ...s.preferences, ...data } })),

      addExtra: () => set((s) => ({ extras: [...s.extras, { id: uuid(), title: "", value: "" }] })),
      updateExtra: (id, data) => set((s) => ({ extras: s.extras.map((x) => (x.id === id ? { ...x, ...data } : x)) })),
      removeExtra: (id) => set((s) => ({ extras: s.extras.filter((x) => x.id !== id) })),

      addLicense: (data) => set((s) => ({ licenses: [...s.licenses, data] })),
      removeLicense: (type) => set((s) => ({ licenses: s.licenses.filter((l) => l.type !== type) })),

      resetCV: () =>
        set({
          personal: initialPersonal,
          about: "",
          experience: [],
          education: [],
          projects: [],
          skills: [],
          languages: [],
          certificates: [],
          portfolio: [],
          references: [],
          drivingLicense: { hasLicense: false, types: [] },
          military: { status: "Yapılmadı", defermentDate: "", description: "" },
          preferences: {},
          extras: [],
          licenses: [],
          workType: "",
          template: "modern",
        }),
    }),
    { name: "cv-store", version: 4 }
  )
);