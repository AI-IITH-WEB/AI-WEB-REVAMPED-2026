import type { AdmissionNotice } from "@/types/content";
import { SITE_ORIGIN } from "./site";

/**
 * Admission notices. Add, edit or remove entries here: the Admissions page
 * sorts them by date and shows them automatically.
 */
export const admissionNotices: AdmissionNotice[] = [
  {
    id: "phd-interview-shortlist-jan-2027",
    date: "2026-11-23",
    category: "PhD",
    text: "The list of candidates shortlisted for the Ph.D. Round 1 interviews for the January 2027 cycle is available. The Round 2 shortlist will be posted later this evening, and the Round 2 interviews will be conducted tomorrow (24 Nov 2026).",
    links: [
      {
        label: "Round 1 interview shortlist (PDF)",
        href: `${SITE_ORIGIN}/wp-content/uploads/2026/11/Interview-Shortlisted-Candidates.pdf`,
      },
    ],
  },
  {
    id: "mtech-ra-interview-shortlist-jan-2027",
    date: "2026-11-23",
    category: "M.Tech",
    text: "The list of candidates shortlisted for the M.Tech. (RA) interviews for the January 2027 cycle is available.",
    links: [
      {
        label: "M.Tech (RA) interview shortlist (PDF)",
        href: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTi5mJdEE5MxrOjmhdEmbLZ5GgQDo8lEUgIsGUOvycJb4BfEecdnHXhflcpnMhe2AJ5yXllvL8sicwN/pub?gid=1402155482&single=true&output=pdf",
      },
    ],
  },
  {
    id: "phd-written-test-shortlist-jan-2027",
    date: "2026-11-16",
    category: "PhD",
    text: "The list of candidates shortlisted for the Ph.D. (Regular and External Modes) written test scheduled for 23 November 2026, for the January 2027 cycle, is available. Shortlisted candidates will receive an email with further details.",
    links: [
      {
        label: "PhD written test shortlist (PDF)",
        href: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQXwfxk4FEtEpZ7NKcPCWetJBUUZQvd3cPUzIK3LjzjZHa7ncY9UgNl_Q5TmCKEt0aiCardirBqs0Ph/pub?gid=1177859433&single=true&output=pdf",
      },
    ],
  },
  {
    id: "mtech-ra-written-test-shortlist-jan-2027",
    date: "2026-11-16",
    category: "M.Tech",
    text: "The list of candidates shortlisted for the M.Tech. (RA) written test for the January 2027 cycle is available.",
    links: [
      {
        label: "M.Tech (RA) written test shortlist (PDF)",
        href: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR_UWwD9PnSDp9nKSaizXEqxyOrYtEPS5Azr0inQarzl9CGh8ZTpM0XxAiymPCtrBoPPfATxxgJBShD/pub?gid=593315521&single=true&output=pdf",
      },
    ],
  },
  {
    id: "mtech-ra-interviews-jan-2027",
    date: "2026-11-06",
    category: "M.Tech",
    text: "Interviews for select M.Tech RA candidates will be conducted online on 25 November 2026 (Wednesday) from 9:00 AM onwards. Depending on the number of candidates shortlisted, some interviews may be conducted on 26 November 2026 (Thursday). Shortlisted candidates will be intimated about the exact times via registered email.",
  },
  {
    id: "phd-interviews-jan-2027",
    date: "2026-11-06",
    category: "PhD",
    text: "Physical interviews for select PhD candidates will be conducted on the afternoon of 23 November (Monday), from 2:00 PM to 6:00 PM, and the entire day on 24 November (Tuesday).",
  },
  {
    id: "written-test-jan-2027",
    date: "2026-11-06",
    category: "M.Tech and PhD",
    text: "The written test will be conducted on 23 November 2026 (Monday), from 9:30 AM to 11:00 AM. It is common to both M.Tech RA and PhD admissions, and will be based on topics covered in the GATE DA syllabus.",
  },
  {
    id: "phd-applications-jan-2027",
    date: "2026-10-26",
    category: "PhD",
    text: "Online applications for the PhD admission cycle January 2027 have started. Application deadline: 10 November 2026, 5:00 PM IST.",
    links: [
      {
        label: "IITH PhD admissions portal",
        href: "https://iith.ac.in/phdadmissions/",
      },
    ],
  },
];

/** Update these for each new cycle. */
export const phdCycle = {
  session: "January 2027",
  deadline: "2026-11-10T17:00:00+05:30",
  deadlineLabel: "10 November 2026, 5:00 PM IST",
};
export const mtechCycle = { session: "January 2027" };

export const admissionLinks = {
  phdPortal: "https://www.iith.ac.in/phdadmissions/",
  mtechPortal: "https://iith.ac.in/academics/post-graduate/",
  phdEmail: "phd.admissions@ai.iith.ac.in",
  mtechEmail: "ai_grad_admissions@iith.ac.in",
  cfiTechnical: "https://www.education.gov.in/en/technical-education-1",
  cfiCentral: "https://www.education.gov.in/central-universities",
  emds: "https://cse.iith.ac.in/admissions/mtechInDataScience.html",
  visvesvarayaBrochure: `${SITE_ORIGIN}/wp-content/uploads/2025/05/Admission_Visvesvaraya_PhD_AI_2025.pdf`,
};

export const mtechResearchAreas = [
  "Deep Learning",
  "Autonomous vehicles",
  "Generative Models",
  "Speech systems",
  "Bayesian learning",
  "Robotics",
  "ML in astronomy",
  "Graphical models",
  "Game Theory and Mechanism Design",
  "Computer Architectures for AI",
  "AI and High-Performance Computing",
  "Fair and Explainable Machine Learning",
  "Computer vision",
  "Video quality assessment",
  "AI for agriculture",
  "Social media and text analysis",
  "Recommendation systems and data mining",
  "Inference algorithms",
  "Big data analysis",
  "AI and Internet of Things",
  "Natural Language Processing",
  "Neuromorphic AI",
];
