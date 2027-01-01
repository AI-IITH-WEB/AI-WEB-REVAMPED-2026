/** Shared shapes for the content files in `src/data`. */

export interface LinkItem {
  label: string;
  /** Internal route ("/people#staff") or absolute external URL. */
  href: string;
}

export interface PageLink {
  title: string;
  path: string;
}

export interface NavItem extends PageLink {
  /** Sub-pages, shown as a menu in the header. */
  children?: PageLink[];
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

/** Text may contain links written as [label](address). */
export type ContentBlock =
  | { type: "h2" | "h3" | "h4" | "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "facts"; items: { label: string; value: string }[] }
  | ({ type: "image" } & ContentImage)
  | { type: "gallery"; images: ContentImage[] };

export interface ContentImage {
  /** Path from the `public` folder. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PageContent {
  title: string;
  intro?: string;
  blocks: ContentBlock[];
}

/** News published before the Google Sheet was introduced. */
export interface ArchivedNews {
  /** YYYY-MM-DD, or YYYY-MM where no day was published. */
  date: string;
  text: string[];
  items?: string[];
}

/** Rows of the Google Sheet, as written by `scripts/fetch-sheets.mjs`. */
export interface NewsItem {
  date: string;
  title: string;
  description?: string;
  link?: string;
  image?: string;
}

export interface ResearchItem extends NewsItem {
  authors?: string;
}

export interface Talk {
  date: string;
  /** 24-hour IST, HH:MM. */
  startTime: string;
  endTime: string;
  title: string;
  speaker: string;
  affiliation?: string;
  photo?: string;
  venue?: string;
  abstract?: string;
  /** Only for talks held before the sheet was introduced. */
  host?: string;
  /** Date as published, when its year is not stated. `date` then only sorts. */
  dateText?: string;
  link?: string;
}

export interface EventItem extends NewsItem {
  /** Last day of an event that runs for several days. */
  endDate?: string;
  venue?: string;
}

export interface SheetData {
  news: NewsItem[];
  research: ResearchItem[];
  events: EventItem[];
  talks: Talk[];
}
