import type { CourseContent, CourseContentGroup } from "@/types/content";
import courseContentsData from "./courseContents.json";

export const courseContents: CourseContentGroup[] = courseContentsData;

/** The #anchor that opens a course on the Program page. */
export const courseAnchor = (course: CourseContent) =>
  `course-${course.code.toLowerCase()}`;
