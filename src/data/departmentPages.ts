import type { PageContent } from "@/types/content";
import appliedResearch from "./pages/applied-research.json";
import awards from "./pages/awards.json";
import events from "./pages/events.json";
import aiAdoption from "./pages/events/ai-adoption-in-industry.json";
import usefulRobots from "./pages/events/building-useful-robots.json";
import entrepreneurship from "./pages/events/entrepreneurship-and-ai.json";
import ethicalAi from "./pages/events/foundations-of-ethical-ai-2026.json";
import ideathon from "./pages/events/ideathon-ai-day-2025.json";
import longHorizon from "./pages/events/long-horizon-open-ended-learning.json";
import foundationResearch from "./pages/foundation-research.json";
import infrastructure from "./pages/infrastructure.json";
import internship from "./pages/internship.json";
import projects from "./pages/projects.json";
import prospectiveFaculty from "./pages/prospective-faculty.json";
import researchLabs from "./pages/research-labs.json";

export interface DepartmentPage {
  path: string;
  content: PageContent;
  /** For search engines. */
  description: string;
  parent?: { title: string; path: string };
}

const page = (
  path: string,
  content: unknown,
  description: string,
  parent?: DepartmentPage["parent"],
): DepartmentPage => ({
  path,
  content: content as PageContent,
  description: `${description} Department of Artificial Intelligence, IIT Hyderabad.`,
  parent,
});

/** Pages moved here from the official website, listed in the footer. */
export const departmentPages = [
  page("/events", events, "Talks, workshops and other events."),
  page("/awards", awards, "Awards and fellowships received by the faculty."),
  page(
    "/foundation-research",
    foundationResearch,
    "Machine learning, computer vision, robotics, language processing and AI ethics.",
  ),
  page(
    "/applied-research",
    appliedResearch,
    "Manufacturing, sustainability, navigation, social media, astrophysics and more.",
  ),
  page("/research-labs", researchLabs, "Research labs and centers."),
  page("/infrastructure", infrastructure, "Computing and research facilities."),
  page("/projects", projects, "Ongoing and past research projects."),
  page("/internship", internship, "Information for recruiters."),
];

const eventsPage = { title: "Events", path: "/events" };

export const eventPages = [
  page(
    "/events/foundations-of-ethical-ai-2026",
    ethicalAi,
    "Workshop, June 2026.",
    eventsPage,
  ),
  page(
    "/events/long-horizon-open-ended-learning",
    longHorizon,
    "Talk by Dr. Vihang Patil.",
    eventsPage,
  ),
  page(
    "/events/ideathon-ai-day-2025",
    ideathon,
    "Ideathon on AI & X.",
    eventsPage,
  ),
  page(
    "/events/entrepreneurship-and-ai",
    entrepreneurship,
    "Talk by Omkar Patil.",
    eventsPage,
  ),
  page(
    "/events/ai-adoption-in-industry",
    aiAdoption,
    "Talk by Surendra Tipparaju.",
    eventsPage,
  ),
  page(
    "/events/building-useful-robots",
    usefulRobots,
    "Talk by Dr. Chayan Sarkar.",
    eventsPage,
  ),
];

export const prospectiveFacultyPage = page(
  "/people/prospective-faculty",
  prospectiveFaculty,
  "Requirements and selection process for faculty applicants.",
  { title: "People", path: "/people" },
);

export const contentPages = [
  ...departmentPages,
  ...eventPages,
  prospectiveFacultyPage,
];
