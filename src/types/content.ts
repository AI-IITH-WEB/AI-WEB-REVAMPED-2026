/** Shared shapes for the content files in `src/data`. */

export interface LinkItem {
  label: string;
  /** Internal route ("/people#staff") or absolute external URL. */
  href: string;
}

export interface NavItem {
  title: string;
  path: string;
  sections: { id: string; title: string }[];
}

export type FacultyGroup = "leadership" | "core" | "affiliated" | "adjunct";

export interface FacultyMember {
  id: string;
  name: string;
  group: FacultyGroup;
  role?: string;
  office?: string;
  image: string;
  researchInterests: string;
  profileUrl?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  email: string;
  image: string;
}

export interface Course {
  code?: string;
  name: string;
  credits?: number;
}

export interface Semester {
  year: number;
  term: "Odd" | "Even" | "Summer";
  courses: Course[];
  total: number;
}

export interface CourseList {
  title: string;
  courses: Course[];
}

export interface CreditSummary {
  rows: { category: string; credits: number; percentage: string }[];
  total: number;
}

export type ProgrammeLevel = "B.Tech" | "M.Tech" | "PhD";

export interface Curriculum {
  id: string;
  programme: ProgrammeLevel;
  label: string;
  title: string;
  semesters: Semester[];
  notes: string[];
  creditSummary?: CreditSummary;
  lists?: CourseList[];
}

export interface Programme {
  /** Matches the anchor used on the existing website. */
  id: string;
  name: string;
  duration: string;
  features: string[];
  curriculumId: string;
  admissionsAnchor?: string;
}

export interface AdmissionNotice {
  id: string;
  /** ISO date (YYYY-MM-DD) on which the notice was published. */
  date: string;
  category: "M.Tech" | "PhD" | "M.Tech and PhD";
  text: string;
  links?: LinkItem[];
}

export interface Committee {
  name: string;
  convener?: string;
  members: { name: string; detail?: string; href?: string }[];
}
