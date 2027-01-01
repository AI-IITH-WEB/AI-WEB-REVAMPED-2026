import type { FacultyGroup, FacultyMember, StaffMember } from "@/types/content";
import facultyData from "./faculty.json";

export const faculty = facultyData as FacultyMember[];

export const facultyGroups: { id: FacultyGroup; title: string }[] = [
  {
    id: "leadership",
    title: "Head of the Department and Distinguished Faculty",
  },
  { id: "core", title: "Core Faculty" },
  { id: "affiliated", title: "Affiliated Faculty from Other Departments" },
  { id: "adjunct", title: "Adjunct Faculty" },
];

export const staff: StaffMember[] = [
  {
    id: "d-ravi-kumar",
    name: "D Ravi Kumar",
    role: "Sr Technical Superintendent",
    email: "ravi.kumar@ai.iith.ac.in",
    image: "/images/people/d-ravi-kumar.webp",
  },
  {
    id: "p-harinadha",
    name: "P Harinadha",
    role: "Jr Technical Superintendent",
    email: "p.harinadha@ai.iith.ac.in",
    image: "/images/people/p-harinadha.webp",
  },
  {
    id: "b-vinod-kumar-raju",
    name: "B Vinod Kumar Raju",
    role: "Assistant",
    email: "vinodk.raju@admin.iith.ac.in",
    image: "/images/people/b-vinod-kumar-raju.webp",
  },
  {
    id: "pyapali-meghana-sree",
    name: "Pyapali Meghana Sree",
    role: "Junior Technician",
    email: "meghana.pyapali@ai.iith.ac.in",
    image: "/images/people/pyapali-meghana-sree.webp",
  },
  {
    id: "c-kefa",
    name: "C Kefa",
    role: "Attender",
    email: "kefa215332@gmail.com",
    image: "/images/people/c-kefa.webp",
  },
];
