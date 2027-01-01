import type { TimetableCourse } from "@/types/content";

/** Segment ranges read better with an en dash. */
const cell = (course: TimetableCourse, key: keyof TimetableCourse) =>
  key === "segments" ? course.segments?.replace("-", "–") : course[key];

const columns: { key: keyof TimetableCourse; title: string }[] = [
  { key: "credits", title: "Credits" },
  { key: "segments", title: "Segments" },
  { key: "slot", title: "Slot" },
  { key: "venue", title: "Venue" },
  { key: "coordinator", title: "Coordinator" },
  { key: "coInstructors", title: "Co-instructors" },
];

interface TimetableCoursesProps {
  title: string;
  courses: TimetableCourse[];
}

/** Every course in the group, including those without a weekly slot. */
const TimetableCourses = ({ title, courses }: TimetableCoursesProps) => {
  const shown = columns.filter(({ key }) =>
    courses.some((course) => course[key]),
  );

  return (
    <>
      <table className="hidden w-full border-collapse text-left text-[0.9375rem] lg:table">
        <caption className="sr-only">Course details: {title}</caption>
        <thead>
          <tr className="border-b-2 border-primary text-sm text-muted">
            <th scope="col" className="py-2 pr-4 font-medium">
              Course
            </th>
            {shown.map(({ key, title: heading }) => (
              <th key={key} scope="col" className="py-2 pr-4 font-medium">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr
              key={`${course.code}-${course.name}`}
              className="border-b border-line align-top"
            >
              <th scope="row" className="py-2.5 pr-4 font-normal">
                {course.code && (
                  <span className="mr-1 tabular-nums text-muted">
                    {course.code}
                  </span>
                )}{" "}
                <span className="font-semibold">{course.name}</span>
              </th>
              {shown.map(({ key }) => (
                <td
                  key={key}
                  className={`py-2.5 pr-4 tabular-nums ${key === "venue" ? "whitespace-nowrap" : ""}`}
                >
                  {cell(course, key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="divide-y divide-line border-y border-line lg:hidden">
        {courses.map((course) => (
          <li key={`${course.code}-${course.name}`} className="py-4">
            <p className="font-semibold">
              {course.name}{" "}
              {course.code && (
                <span className="ml-1 font-normal text-muted">
                  {course.code}
                </span>
              )}
            </p>
            <dl className="mt-2 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-[0.9375rem]">
              {shown
                .filter(({ key }) => course[key])
                .map(({ key, title: heading }) => (
                  <div key={key} className="contents">
                    <dt className="text-muted">{heading}</dt>
                    <dd className="[overflow-wrap:anywhere]">
                      {cell(course, key)}
                    </dd>
                  </div>
                ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TimetableCourses;
