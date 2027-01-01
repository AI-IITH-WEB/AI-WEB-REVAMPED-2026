import { committees, responsibilities } from "@/data/committees";
import { courseAnchor, courseContents } from "@/data/courseContents";
import { faculty, staff } from "@/data/people";
import { curricula } from "@/data/programs";
import { contentPages } from "@/data/departmentPages";
import { navigation } from "@/data/site";

export interface SearchEntry {
  title: string;
  detail: string;
  href: string;
}

const pages: SearchEntry[] = navigation.flatMap((item) => [
  { title: item.title, detail: "Page", href: item.path },
  ...(item.children ?? []).map((child) => ({
    title: child.title,
    detail: item.title,
    href: child.path,
  })),
  ...item.sections.map((section) => ({
    title: section.title,
    detail: item.title,
    href: `${item.path}#${section.id}`,
  })),
]);

const people: SearchEntry[] = [
  ...faculty.map((member) => ({
    title: member.name,
    detail: `Faculty: ${member.researchInterests}`,
    href: `/people#${member.id}`,
  })),
  ...staff.map((member) => ({
    title: member.name,
    detail: `Staff: ${member.role}`,
    href: `/people#${member.id}`,
  })),
];

const contents: SearchEntry[] = courseContents.flatMap((group) =>
  group.courses.map((course) => ({
    title: `${course.code} ${course.name}`,
    detail: "Course Contents",
    href: `/programs#${courseAnchor(course)}`,
  })),
);

/** One entry per course; the first curriculum that lists it wins. */
const courses: SearchEntry[] = [
  ...new Map(
    curricula
      .flatMap((curriculum) =>
        [
          ...curriculum.semesters.flatMap((semester) => semester.courses),
          ...(curriculum.lists ?? []).flatMap((list) => list.courses),
        ].map((course) => ({
          title: [course.code, course.name].filter(Boolean).join(" "),
          detail: `Course: ${curriculum.title}`,
          href: `/programs?curriculum=${curriculum.id}#curriculum`,
        })),
      )
      .reverse()
      .map((entry) => [entry.title.toLowerCase(), entry] as const),
  ).values(),
].reverse();

const roles: SearchEntry[] = [
  ...committees,
  ...responsibilities.flatMap((group) => group.roles),
].map((role) => ({
  title: role.name,
  detail: [role.convener, ...role.members.map((member) => member.name)]
    .filter(Boolean)
    .join(", "),
  href: "/contact#committees",
}));

/** Pages from the content files, with their main headings. */
const contentEntries: SearchEntry[] = [
  { title: "News Archive", detail: "Page", href: "/news/archive" },
  ...contentPages.map((page) => ({
    title: page.content.title,
    detail: [
      page.parent?.title ?? "Page",
      ...page.content.blocks.flatMap((block) =>
        block.type === "h2" ? [block.text] : [],
      ),
    ].join(", "),
    href: page.path,
  })),
];

const index = [
  ...pages,
  ...people,
  ...roles,
  ...contentEntries,
  ...contents,
  ...courses,
];

/** Returns entries containing every word of the query, title matches first. */
export function searchSite(query: string, limit = 20): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const inTitle: SearchEntry[] = [];
  const elsewhere: SearchEntry[] = [];
  for (const entry of index) {
    const title = entry.title.toLowerCase();
    const text = `${title} ${entry.detail.toLowerCase()}`;
    if (words.every((word) => title.includes(word))) inTitle.push(entry);
    else if (words.every((word) => text.includes(word))) elsewhere.push(entry);
  }
  return [...inTitle, ...elsewhere].slice(0, limit);
}
