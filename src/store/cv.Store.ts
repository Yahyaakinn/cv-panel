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
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

/* ========= EDUCATION ========= */
export interface EducationItem {
  id: string;
  school: string;
  department: string;
  startDate: string;
  endDate: string;
  description?: string;
  diplomaGrade?: string;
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
  name: string;
  description: string;
  link?: string;
}

/* ========= PORTFOLIO ========= */
export interface PortfolioItem {
  id: string;
  title: string;
  url: string;
}

/* ========= REFERENCE ========= */
export interface ReferenceItem {
  id: string;
  name: string;
  company: string;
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
  /* PREMIUM */
  isPremium: boolean;
  setPremium: (v: boolean) => void;

  /* CORE */
  personal: PersonalInfo;
  about: string;

  /* TIMELINE */
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];

  /* LIST */
  skills: string[];
  languages: string[];
  certificates: CertificateItem[];

  /* EXTRA */
  portfolio: PortfolioItem[];
  references: ReferenceItem[];
  drivingLicense: DrivingLicense;
  military: MilitaryService;
  preferences: Preferences;
  extras: ExtraItem[];

  /* WORK TYPE (EKLENDİ) */
  workType?: string;
  setWorkType: (v: string) => void;

  /* TEMPLATE */
  template: TemplateType;
  setTemplate: (v: TemplateType) => void;

  /* BASIC */
  setPersonal: (data: Partial<PersonalInfo>) => void;
  setAbout: (v: string) => void;
  setSkills: (v: string[]) => void;
  setLanguages: (v: string[]) => void;

  /* EXPERIENCE */
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;

  /* EDUCATION */
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;

  /* PROJECT */
  addProject: () => void;
  updateProject: (id: string, data: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;

  /* CERTIFICATE */
  addCertificate: () => void;
  updateCertificate: (id: string, data: Partial<CertificateItem>) => void;
  removeCertificate: (id: string) => void;

  /* PORTFOLIO */
  addPortfolio: () => void;
  updatePortfolio: (id: string, data: Partial<PortfolioItem>) => void;
  removePortfolio: (id: string) => void;

  /* REFERENCE */
  addReference: () => void;
  updateReference: (id: string, data: Partial<ReferenceItem>) => void;
  removeReference: (id: string) => void;

  /* DRIVING */
  setDrivingLicense: (data: DrivingLicense) => void;

  /* MILITARY */
  setMilitary: (data: Partial<MilitaryService>) => void;

  /* PREFERENCES */
  setPreferences: (data: Partial<Preferences>) => void;

  /* EXTRAS */
  addExtra: () => void;
  updateExtra: (id: string, data: Partial<ExtraItem>) => void;
  removeExtra: (id: string) => void;

  /* RESET */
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

      /* WORK TYPE (EKLENDİ) */
      workType: "",
      setWorkType: (v) =>
        set(() => ({
          workType: v,
        })),

      template: "modern",
      setTemplate: (v) => set({ template: v }),

      setPersonal: (data) =>
        set((s) => ({ personal: { ...s.personal, ...data } })),
      setAbout: (v) => set({ about: v }),
      setSkills: (v) => set({ skills: v }),
      setLanguages: (v) => set({ languages: v }),

      addExperience: () =>
        set((s) => ({
          experience: [
            ...s.experience,
            {
              id: uuid(),
              company: "",
              position: "",
              startDate: "",
              endDate: "",
              description: "",
            },
          ],
        })),

      updateExperience: (id, data) =>
        set((s) => ({
          experience: s.experience.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        })),

      removeExperience: (id) =>
        set((s) => ({
          experience: s.experience.filter((e) => e.id !== id),
        })),

      addEducation: () =>
        set((s) => ({
          education: [
            ...s.education,
            {
              id: uuid(),
              school: "",
              department: "",
              startDate: "",
              endDate: "",
              description: "",
              diplomaGrade: "",
            },
          ],
        })),

      updateEducation: (id, data) =>
        set((s) => ({
          education: s.education.map((e) =>
            e.id === id ? { ...e, ...data } : e
          ),
        })),

      removeEducation: (id) =>
        set((s) => ({
          education: s.education.filter((e) => e.id !== id),
        })),

      addProject: () =>
        set((s) => ({
          projects: [
            ...s.projects,
            { id: uuid(), name: "", description: "", link: "" },
          ],
        })),

      updateProject: (id, data) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        })),

      removeProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
        })),

      addCertificate: () =>
        set((s) => ({
          certificates: [
            ...s.certificates,
            { id: uuid(), title: "", organization: "", year: "" },
          ],
        })),

      updateCertificate: (id, data) =>
        set((s) => ({
          certificates: s.certificates.map((c) =>
            c.id === id ? { ...c, ...data } : c
          ),
        })),

      removeCertificate: (id) =>
        set((s) => ({
          certificates: s.certificates.filter((c) => c.id !== id),
        })),

      addPortfolio: () =>
        set((s) => ({
          portfolio: [...s.portfolio, { id: uuid(), title: "", url: "" }],
        })),

      updatePortfolio: (id, data) =>
        set((s) => ({
          portfolio: s.portfolio.map((p) =>
            p.id === id ? { ...p, ...data } : p
          ),
        })),

      removePortfolio: (id) =>
        set((s) => ({
          portfolio: s.portfolio.filter((p) => p.id !== id),
        })),

      addReference: () =>
        set((s) => ({
          references: [
            { id: uuid(), name: "", company: "", contact: "" },
            ...s.references,
          ],
        })),

      updateReference: (id, data) =>
        set((s) => ({
          references: s.references.map((r) =>
            r.id === id ? { ...r, ...data } : r
          ),
        })),

      removeReference: (id) =>
        set((s) => ({
          references: s.references.filter((r) => r.id !== id),
        })),

      setDrivingLicense: (data) => set({ drivingLicense: data }),

      setMilitary: (data) =>
        set((s) => ({ military: { ...s.military, ...data } })),

      setPreferences: (data) =>
        set((s) => ({ preferences: { ...s.preferences, ...data } })),

      addExtra: () =>
        set((s) => ({
          extras: [...s.extras, { id: uuid(), title: "", value: "" }],
        })),

      updateExtra: (id, data) =>
        set((s) => ({
          extras: s.extras.map((x) =>
            x.id === id ? { ...x, ...data } : x
          ),
        })),

      removeExtra: (id) =>
        set((s) => ({
          extras: s.extras.filter((x) => x.id !== id),
        })),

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
          military: {
            status: "Yapılmadı",
            defermentDate: "",
            description: "",
          },
          preferences: {},
          extras: [],
          template: "modern",
        }),
    }),
    {
      name: "cv-store",
      version: 4,
    }
  )
);