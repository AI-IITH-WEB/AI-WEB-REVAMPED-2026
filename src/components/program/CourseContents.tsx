import { useState } from "react";
import { useLocation } from "react-router-dom";
import FilterField from "@/components/common/FilterField";
import { courseAnchor, courseContents } from "@/data/courseContents";
import type { CourseContent } from "@/types/content";
import CourseDetails from "./CourseDetails";

const total = courseContents.reduce(
  (sum, group) => sum + group.courses.length,
  0,
);

const searchText = (course: CourseContent) =>
  [
    course.code,
    course.name,
    course.audience,
    ...course.contents.flatMap((part) => [part.title, part.text]),
  ]
    .join(" ")
    .toLowerCase();

const CourseContents = () => {
  const { hash } = useLocation();
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const groups = courseContents.map((group) => ({
    ...group,
    courses: group.courses.filter((course) => {
      const text = searchText(course);
      return words.every((word) => text.includes(word));
    }),
  }));
  const shown = groups.reduce((sum, group) => sum + group.courses.length, 0);

  return (
    <>
      <FilterField
        id="course-filter"
        label="Find a course by code, name or topic"
        value={query}
        onChange={setQuery}
        status={
          shown > 0
            ? `Showing ${shown} of ${total} courses`
            : "No courses match. Try a broader topic, such as “networks”."
        }
      />
      {groups
        .filter((group) => group.courses.length > 0)
        .map((group) => (
          <div key={group.id} className="mt-10">
            <h3 className="border-b-2 border-primary pb-2 font-serif text-2xl font-bold text-primary">
              {group.title}
            </h3>
            {group.courses.map((course) => (
              <CourseDetails
                key={course.code}
                course={course}
                open={hash === `#${courseAnchor(course)}`}
              />
            ))}
          </div>
        ))}
    </>
  );
};

export default CourseContents;
