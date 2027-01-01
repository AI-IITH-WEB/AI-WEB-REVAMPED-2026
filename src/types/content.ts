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

/** One row of the published timetable. Blank cells are left out. */
export interface TimetableCourse {
  code?: string;
  name: string;
  /** Text, because some entries carry a condition: "6 (3-yr MTech)". */
  credits?: string;
  /** Parts of the semester, 1 to 6: "1-2". */
  segments?: string;
  /** Slot letter, or alternatives: "B/A". */
  slot?: string;
  venue?: string;
  coordinator?: string;
  coInstructors?: string;
}

export interface TimetableGroup {
  id: string;
  label: string;
  title: string;
  courses: TimetableCourse[];
}

export interface CourseContent {
  code: string;
  name: string;
  /** Who the course is meant for, as published. */
  audience: string;
  /** Topics separated by semicolons are shown as a list. */
  contents: { title?: string; text: string }[];
  /** Book and article titles are wrapped in *asterisks*. */
  references?: { title?: string; items: string[] }[];
}

export interface CourseContentGroup {
  id: string;
  title: string;
  courses: CourseContent[];
}
