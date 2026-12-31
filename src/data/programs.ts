import type { Curriculum, LinkItem, Programme } from "@/types/content";
import curriculaData from "./curricula.json";
import { SITE_ORIGIN } from "./site";

export const curricula = curriculaData as Curriculum[];

export const programmes: Programme[] = [
  {
    id: "btech-ai",
    name: "B.Tech in Artificial Intelligence",
    duration: "4 years",
    features: [
      "Fractal academic structure, with courses offered at varying depths",
      "Freedom to pursue courses from other departments such as CSE, EE and Mathematics",
      "Option for semester-long internships",
    ],
    curriculumId: "btech-2026",
  },
  {
    id: "mtech-teaching",
    name: "M.Tech, Teaching Assistantship",
    duration: "2 years",
    features: [
      "1 year of coursework",
      "1 year of faculty-mentored research work",
    ],
    curriculumId: "mtech-2yr",
  },
  {
    id: "mtech-research",
    name: "M.Tech, Research Assistantship",
    duration: "3 years",
    features: [
      "1 year of coursework",
      "2 years of faculty-mentored and industry-guided research work",
    ],
    curriculumId: "mtech-ra-july",
    admissionsAnchor: "mtech",
  },
  {
    id: "phd",
    name: "PhD",
    duration: "1 year of coursework, then a few years of research",
    features: [
      "Work on cutting-edge research projects with faculty and industry partners",
      "Assist faculty as Teaching Assistants in UG and PG courses",
    ],
    curriculumId: "phd-direct",
    admissionsAnchor: "phd",
  },
];

export const courseAreas: { title: string; courses: string[] }[] = [
  {
    title: "Core AI and ML",
    courses: [
      "Foundations of Machine Learning",
      "Deep Learning",
      "Reinforcement Learning",
      "Advanced Data Structures Algorithms",
      "Applied Statistics",
      "Sequence Models",
      "Advanced Topics in ML (Online Learning)",
      "Explainable AI",
      "AI in Humanity",
      "Game Theory & Mechanism Design",
      "Kernel Methods",
      "Bayesian Data Analysis",
      "Intro to Statistical Learning Theory",
      "Stochastic Processes for Machine Learning",
      "Introduction to Submodular Functions",
    ],
  },
  {
    title: "Computer Science",
    courses: [
      "Introduction to Programming",
      "Discrete Mathematics",
      "Database Management Systems",
      "Compilers",
      "Computer Architecture",
      "Operating Systems",
      "Parallel & Concurrent Programming",
      "Distributed Computing",
    ],
  },
  {
    title: "Electrical (Foundation)",
    courses: [
      "Linear Algebra",
      "Probability and Random Variables",
      "Matrix Theory",
      "Convex Optimization",
      "Mobile Robotics",
      "Information Theory and Coding",
    ],
  },
  {
    title: "Speech and Vision",
    courses: [
      "Speech and Vision",
      "Computer Vision",
      "Speech Systems",
      "Image and Video Processing",
      "Surveillance Video Analytics",
      "Video Content Analysis",
    ],
  },
  {
    title: "Language Processing",
    courses: [
      "Natural Language Processing",
      "Information Retrieval",
      "Text Processing",
      "Data Mining",
    ],
  },
];

export const programResources: LinkItem[] = [
  {
    label: "Timetable (Fall 2026)",
    href: `${SITE_ORIGIN}/time-table/index.html`,
  },
  {
    label: "Course contents",
    href: `${SITE_ORIGIN}/courses-draft/index.html`,
  },
  {
    label: "Department brochure 2025 (PDF)",
    href: `${SITE_ORIGIN}/wp-content/uploads/2025/01/AI_DepartmentBrochure-2025-v3.pdf`,
  },
];
