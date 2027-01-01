import type { LinkItem, NavItem, PageLink } from "@/types/content";

/** Public address of this website, used for canonical URLs. */
export const SITE_ORIGIN = "https://ai-iith-web.github.io/AI-WEB-REVAMPED-2026";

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

/**
 * Header logos, shown as supplied. When `public/logos/iith-logo.png` and
 * `public/logos/ai-dept-logo.png` are added, change `src`, `width` and
 * `height` here to match them.
 */
export const logos = {
  institute: {
    src: "/images/iith-logo-640.webp",
    alt: "IIT Hyderabad, home page",
    width: 640,
    height: 209,
  },
  department: {
    src: "/AI-dept-logo.svg",
    alt: "Department of Artificial Intelligence, home page",
    width: 224,
    height: 204,
  },
};

export const aboutPages: PageLink[] = [
  { title: "About the Department", path: "/about/department" },
  { title: "Message from HOD", path: "/about/hod-message" },
  { title: "Programs Overview", path: "/about/programs-overview" },
  { title: "About the Logo", path: "/about/logo" },
];

/** Drives the header, footer and site search. */
export const navigation: NavItem[] = [
  { title: "About", path: "/about", children: aboutPages, sections: [] },
  {
    title: "Programs",
    path: "/programs",
    sections: [
      { id: "programs-offered", title: "Programs Offered" },
      { id: "curriculum", title: "Curriculum" },
      { id: "timetable", title: "Timetable" },
      { id: "course-contents", title: "Course Contents" },
      { id: "course-areas", title: "Course Areas" },
      { id: "resources", title: "Resources" },
    ],
  },
  {
    title: "People",
    path: "/people",
    sections: [
      { id: "faculty", title: "Faculty" },
      { id: "staff", title: "Department Staff" },
      { id: "students", title: "Students" },
      { id: "prospective-faculty", title: "Prospective Faculty" },
    ],
  },
  {
    title: "Admissions",
    path: "/admissions",
    sections: [
      { id: "notices", title: "Notices" },
      { id: "mtech", title: "M.Tech Admissions" },
      { id: "phd", title: "PhD Admissions" },
      { id: "visvesvaraya", title: "Visvesvaraya PhD Scheme" },
    ],
  },
  {
    title: "Contact Info",
    path: "/contact",
    sections: [
      { id: "contact-details", title: "Contact Details" },
      { id: "location", title: "Location" },
      { id: "committees", title: "Committees and Responsibilities" },
      { id: "site-maintainers", title: "Site Maintainers" },
    ],
  },
];

/** Sections of the former single About page, which are now pages. */
export const aboutAnchors: Record<string, string> = {
  "#about-us": "/about/department",
  "#message-hod": "/about/hod-message",
  "#courses-we-offer": "/about/programs-overview",
  "#about-the-logo": "/about/logo",
};

/** Paths on the official website mapped to their new location. */
export const legacyRedirects: Record<string, string> = {
  "/about/index.html": "/about",
  "/about-the-logo": "/about/logo",
  "/programs/index.html": "/programs",
  "/btech-curriculum": "/programs?curriculum=btech-2026#curriculum",
  "/mtech-curriculum": "/programs?curriculum=mtech-2yr#curriculum",
  "/courses-draft": "/programs#course-contents",
  "/time-table": "/programs#timetable",
  "/phd-curriculum": "/programs?curriculum=phd-direct#curriculum",
  "/faculty": "/people#faculty",
  "/staff": "/people#staff",
  "/student-details": "/people#students",
  "/information-for-prospective-faculty": "/people/prospective-faculty",
  "/m-tech-admissions_2027_jan": "/admissions#mtech",
  "/phd-admission": "/admissions#phd",
  "/phd-admission/phd-admission-copy": "/admissions#phd",
  "/admission-visvesvaraya-phd-scheme": "/admissions#visvesvaraya",
  "/news/index.html": "/news/archive",
  "/news": "/news/archive",
  "/events/index.html": "/events",
  "/awards/index.html": "/awards",
  "/foundation-research/index.html": "/foundation-research",
  "/applied-research/index.html": "/applied-research",
  "/research-labs/index.html": "/research-labs",
  "/infrastructure/index.html": "/infrastructure",
  "/projects/index.html": "/projects",
  "/internship/index.html": "/internship",
  "/workshop-on-foundations-of-ethical-ai":
    "/events/foundations-of-ethical-ai-2026",
  "/talk-challenges-in-long-horizon-open-ended-learning":
    "/events/long-horizon-open-ended-learning",
  "/ideathon-ai-day-2025": "/events/ideathon-ai-day-2025",
  "/building-useful-robots-from-industry-to-house-hold":
    "/events/building-useful-robots",
  "/overview-of-ai-adoption-in-industry-case-studies-and-approach":
    "/events/ai-adoption-in-industry",
  "/balancing-skepticism-and-innovation-the-intersection-of-entrepreneurship-and-ai":
    "/events/entrepreneurship-and-ai",
  "/contact/index.html": "/contact#committees",
  "/contact-2": "/contact#contact-details",
};
