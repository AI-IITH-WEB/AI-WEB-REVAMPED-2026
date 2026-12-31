import type { Course } from "@/types/content";

interface CourseTableProps {
  caption: string;
  courses: Course[];
  total?: number;
}

const CourseTable = ({ caption, courses, total }: CourseTableProps) => {
  const hasCodes = courses.some((course) => course.code);
  const hasCredits = courses.some((course) => course.credits !== undefined);

  return (
    <table className="w-full border-collapse text-left text-[0.9375rem]">
      <caption className="pb-2 text-left font-semibold text-primary">
        {caption}
      </caption>
      <thead>
        <tr className="border-b-2 border-primary text-sm text-muted">
          {hasCodes && (
            <th scope="col" className="w-24 py-2 pr-3 font-medium">
              Code
            </th>
          )}
          <th scope="col" className="py-2 pr-3 font-medium">
            Course
          </th>
          {hasCredits && (
            <th scope="col" className="w-16 py-2 text-right font-medium">
              Credits
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {courses.map((course, index) => (
          <tr
            key={`${course.code}-${course.name}-${index}`}
            className="border-b border-line align-top"
          >
            {hasCodes && (
              <td className="py-2 pr-3 tabular-nums text-muted">
                {course.code}
              </td>
            )}
            <td className="py-2 pr-3">{course.name}</td>
            {hasCredits && (
              <td className="py-2 text-right tabular-nums">{course.credits}</td>
            )}
          </tr>
        ))}
      </tbody>
      {total !== undefined && (
        <tfoot>
          <tr className="font-semibold">
            <th scope="row" colSpan={hasCodes ? 2 : 1} className="py-2">
              Total
            </th>
            <td className="py-2 text-right tabular-nums">{total}</td>
          </tr>
        </tfoot>
      )}
    </table>
  );
};

export default CourseTable;
