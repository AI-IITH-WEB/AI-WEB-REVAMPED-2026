import type { LinkItem, NavItem } from "@/types/content";

/** Public origin of the department website, used for canonical URLs. */
export const SITE_ORIGIN = "https://ai.iith.ac.in";

export const DEPARTMENT = "Department of Artificial Intelligence";
export const INSTITUTE = "Indian Institute of Technology Hyderabad";

export const contact = {
  phone: "040-2301-8651",
  phoneHref: "tel:+914023018651",
  officeEmail: "office@ai.iith.ac.in",
  headEmail: "head@ai.iith.ac.in",
  addressLines: [
    INSTITUTE,
    "Near NH-65, Sangareddy, Kandi",
    "Telangana, India 502285",
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Indian+Institute+of+Technology+Hyderabad+Kandi+Telangana+502285",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=IITH%20Road%2C%20Near%20NH-65%2C%20Sangareddy%2C%20Kandi%2C%20Telangana%20502285&t=m&z=13&output=embed&iwloc=near",
};

export const socialLinks: LinkItem[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ai-iith/" },
  { label: "X (Twitter)", href: "https://x.com/AI_IITHyderabad" },
  { label: "Instagram", href: "https://www.instagram.com/ai_iith" },
];

/** Drives the header, footer, on-page links and site search. */
export const navigation: NavItem[] = [
  {
    title: "About",
    path: "/about",
    sections: [
      { id: "about-us", title: "About the department" },
      { id: "message-hod", title: "Message from the Head" },
      { id: "courses-we-offer", title: "Programs overview" },
      { id: "about-the-logo", title: "About the logo" },
    ],
  },
  {
    title: "Program",
    path: "/programs",
    sections: [
      { id: "programs-offered", title: "Programs offered" },
      { id: "curriculum", title: "Curriculum" },
      { id: "timetable", title: "Timetable" },
      { id: "course-contents", title: "Course contents" },
      { id: "course-areas", title: "Course areas" },
      { id: "resources", title: "Resources" },
    ],
  },
  {
    title: "People",
    path: "/people",
    sections: [
      { id: "faculty", title: "Faculty" },
      { id: "staff", title: "Staff" },
      { id: "students", title: "Students" },
      { id: "prospective-faculty", title: "Prospective faculty" },
    ],
  },
  {
    title: "Admissions",
    path: "/admissions",
    sections: [
      { id: "notices", title: "Notices" },
      { id: "mtech", title: "M.Tech admissions" },
      { id: "phd", title: "PhD admissions" },
      { id: "visvesvaraya", title: "Visvesvaraya PhD Scheme" },
    ],
  },
  {
    title: "Contact Info",
    path: "/contact",
    sections: [
      { id: "contact-details", title: "Contact details" },
      { id: "location", title: "Location" },
      { id: "committees", title: "Committees" },
      { id: "site-maintainers", title: "Site maintainers" },
    ],
  },
];

/**
 * Sections that have not been redesigned yet. They stay on the existing
 * website so that no information is lost during this phase.
 */
export const existingSiteLinks: LinkItem[] = [
  { label: "News", href: `${SITE_ORIGIN}/news/index.html` },
  { label: "Events", href: `${SITE_ORIGIN}/events/index.html` },
  { label: "Awards", href: `${SITE_ORIGIN}/awards/index.html` },
  {
    label: "Foundation research",
    href: `${SITE_ORIGIN}/foundation-research/index.html`,
  },
  {
    label: "Applied research",
    href: `${SITE_ORIGIN}/applied-research/index.html`,
  },
  { label: "Research labs", href: `${SITE_ORIGIN}/research-labs/index.html` },
  {
    label: "Infrastructure",
    href: `${SITE_ORIGIN}/infrastructure/index.html`,
  },
  { label: "Projects", href: `${SITE_ORIGIN}/projects/index.html` },
  { label: "Internship", href: `${SITE_ORIGIN}/internship/index.html` },
];

/** Paths on the existing website mapped to their new location. */
export const legacyRedirects: Record<string, string> = {
  "/about/index.html": "/about",
  "/about-the-logo": "/about#about-the-logo",
  "/programs/index.html": "/programs",
  "/btech-curriculum": "/programs?curriculum=btech-2026#curriculum",
  "/mtech-curriculum": "/programs?curriculum=mtech-2yr#curriculum",
  "/courses-draft": "/programs#course-contents",
  "/time-table": "/programs#timetable",
  "/phd-curriculum": "/programs?curriculum=phd-direct#curriculum",
  "/faculty": "/people#faculty",
  "/staff": "/people#staff",
  "/student-details": "/people#students",
  "/information-for-prospective-faculty": "/people#prospective-faculty",
  "/m-tech-admissions_2027_jan": "/admissions#mtech",
  "/phd-admission": "/admissions#phd",
  "/phd-admission/phd-admission-copy": "/admissions#phd",
  "/admission-visvesvaraya-phd-scheme": "/admissions#visvesvaraya",
  "/contact/index.html": "/contact#committees",
  "/contact-2": "/contact#contact-details",
};
