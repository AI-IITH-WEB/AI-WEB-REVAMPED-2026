import type { Committee } from "@/types/content";

const people = (...names: string[]) => names.map((name) => ({ name }));

/** Committees with a convener or an extended membership. */
export const committees: Committee[] = [
  {
    name: "Department Post Graduate Committee (DPGC)",
    convener: "Dr. Phanindra Jampana",
    members: people("Dr. Ganesh Ghalme", "Dr. Ashesh", "Dr. Karthik P N"),
  },
  {
    name: "Department Under Graduate Committee (DUGC)",
    convener: "Dr. Ganesh Ghalme",
    members: people("Dr. Konda Reddy", "Dr. Karthik P N", "Dr. Venkatraman"),
  },
  {
    name: "Faculty Search Committee (FSC)",
    convener: "Dr. Ganesh Ghalme",
    members: people(
      "Dr. Maunendra Sankar Desarkar",
      "Dr. Soumya Jana",
      "Dr. Sumohana S. Channappayya",
      "Dr. K Sri Rama Murty",
      "Dr. Srijith P.K.",
      "Dr. Vineeth N Balasubramanian",
      "Dr. PN Karthik",
      "Dr. Aditya Siripuram",
    ),
  },
  {
    name: "Departmental Advisory Committee (DAC)",
    members: [
      {
        name: "Dr. Y Narahari",
        detail: "Department of CSA, Indian Institute of Science",
        href: "https://eecs.iisc.ac.in/people/y-narahari/",
      },
      {
        name: "Dr. Manish Gupta",
        detail: "Senior Director, Google DeepMind India",
        href: "https://www.ashoka.edu.in/profile/manish-gupta-3/",
      },
    ],
  },
];

/** Individual responsibilities, grouped for scanning. */
export const responsibilities: { title: string; roles: Committee[] }[] = [
  {
    title: "Students and Faculty Advisors (FA)",
    roles: [
      { name: "FA B.Tech 2023", members: people("Dr. Konda Reddy") },
      { name: "FA B.Tech 2024", members: people("Dr. Karthik P N") },
      { name: "FA B.Tech 2025", members: people("Dr. Karthik P N") },
      { name: "FA B.Tech 2026", members: people("Dr. Venkatraman") },
      { name: "FA M.Tech 2023", members: people("Dr. Ganesh Ghalme") },
      { name: "FA M.Tech 2024", members: people("Dr. Karthik P N") },
      { name: "FA M.Tech 2025", members: people("Dr. Ganesh Ghalme") },
      { name: "FA M.Tech 2026", members: people("Dr. Ashesh") },
      {
        name: "PhD Fac Coordinator",
        members: people("Dr. Phanindra Jampana"),
      },
      { name: "Sunshine Coordinator", members: people("Dr. Swetha Ganesh") },
      {
        name: "Grievance Cell",
        members: people("Dr. Ashesh", "Dr. Sreedurga"),
      },
    ],
  },
  {
    title: "Admissions and Outreach",
    roles: [
      {
        name: "M.Tech Admissions",
        members: people("Dr. Konda Reddy", "Dr. Sreedurga / Dr. Swetha"),
      },
      { name: "COAP", members: people("Dr. Sreedurga / Dr. Swetha") },
      { name: "Ph.D. Admissions", members: people("Dr. Karthik P N") },
      { name: "Outreach Team", members: people("Dr. Karthik P N") },
      { name: "Alumni Connect", members: people("Dr. Karthik P N") },
      {
        name: "Placement Coordinators",
        members: people("Dr. Swetha Ganesh", "Dr. Ankit"),
      },
    ],
  },
  {
    title: "Administration and Facilities",
    roles: [
      { name: "AAC", members: people("Dr. K Sri Rama Murty") },
      { name: "ARC", members: people("Dr. Ganesh / Dr. Ankit") },
      {
        name: "Timetable Coordinators",
        members: people("Dr. Ashesh", "Dr. Ankit"),
      },
      { name: "Server Fac Coordinator", members: people("Dr. Ashesh") },
      { name: "Library Committee", members: people("Dr. Venkatraman") },
      { name: "Space Committee", members: people("Dr. Soumya Jana") },
      { name: "Finance Committee", members: people("Dr. Soumya Jana") },
      {
        name: "Procurement Committee",
        members: people(
          "Dr. Phanindra Jampana",
          "Dr. Prasanth",
          "Dr. Srijith P K",
        ),
      },
      {
        name: "Building planning",
        members: people(
          "Dr. Sumohana",
          "Dr. Soumya",
          "Dr. Ganesh",
          "Dr. Konda Reddy",
        ),
      },
    ],
  },
];

export const siteMaintainers = [
  { name: "Shiven Bajpai", email: "ai24btech11030@iith.ac.in" },
  { name: "Shivram S", email: "ai24btech11031@iith.ac.in" },
  { name: "Harinadha P", email: "p.harinadha@ai.iith.ac.in" },
];
