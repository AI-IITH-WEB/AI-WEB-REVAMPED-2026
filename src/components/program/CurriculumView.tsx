import type { Curriculum, ProgrammeLevel } from "@/types/content";
import SmartLink from "@/components/common/SmartLink";
import CourseTable from "./CourseTable";

const electives: Record<ProgrammeLevel, { id: string; label: string }> = {
  "B.Tech": { id: "btech-electives", label: "B.Tech Elective Baskets" },
  "M.Tech": { id: "mtech-electives", label: "M.Tech Elective List" },
  PhD: { id: "phd-electives", label: "PhD Elective List" },
};

/** Lists whose credits add up to a requirement, so a total is meaningful. */
const requirementLists = ["Coursework", "Minor in AI Curriculum"];

const CurriculumView = ({ curriculum }: { curriculum: Curriculum }) => (
  <div>
    <h3>{curriculum.title}</h3>

    {curriculum.semesters.length > 0 && (
      <div className="mt-6 grid items-start gap-x-10 gap-y-10 xl:grid-cols-2">
        {curriculum.semesters.map((semester) => (
          <CourseTable
            key={`${semester.year}-${semester.term}`}
            caption={
              semester.term === "Summer"
                ? `Year ${semester.year}, Summer`
                : `Year ${semester.year}, ${semester.term} Semester`
            }
            courses={semester.courses}
            total={semester.total}
          />
        ))}
      </div>
    )}

    {curriculum.lists && (
      <div className="mt-10 space-y-10">
        {curriculum.lists.map((list) => {
          return (
            <CourseTable
              key={list.title}
              caption={list.title}
              courses={list.courses}
              total={
                requirementLists.includes(list.title)
                  ? list.courses.reduce(
                      (sum, course) => sum + (course.credits ?? 0),
                      0,
                    )
                  : undefined
              }
            />
          );
        })}
      </div>
    )}

    {curriculum.creditSummary && (
      <table className="mt-10 w-full border-collapse text-left text-[0.9375rem]">
        <caption className="pb-2 text-left font-semibold text-primary">
          Credits by Category
        </caption>
        <thead>
          <tr className="border-b-2 border-primary text-sm text-muted">
            <th scope="col" className="py-2 pr-3 font-medium">
              Category
            </th>
            <th scope="col" className="py-2 pr-3 text-right font-medium">
              Credits
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {curriculum.creditSummary.rows.map((row) => (
            <tr key={row.category} className="border-b border-line">
              <th scope="row" className="py-2 pr-3 font-normal">
                {row.category}
              </th>
              <td className="py-2 pr-3 text-right tabular-nums">
                {row.credits}
              </td>
              <td className="py-2 text-right tabular-nums">{row.percentage}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="font-semibold">
            <th scope="row" className="py-2">
              Total
            </th>
            <td className="py-2 pr-3 text-right tabular-nums">
              {curriculum.creditSummary.total}
            </td>
            <td className="py-2 text-right tabular-nums">100%</td>
          </tr>
        </tfoot>
      </table>
    )}

    {electives[curriculum.programme].id !== curriculum.id && (
      <p className="mt-8">
        <SmartLink
          href={`/programs?curriculum=${electives[curriculum.programme].id}#curriculum`}
        >
          {electives[curriculum.programme].label}
        </SmartLink>
      </p>
    )}

    {curriculum.notes.length > 0 && (
      <div className="mt-8">
        <h4>Notes</h4>
        <ul className="mt-3 list-none space-y-2 text-[0.9375rem]">
          {curriculum.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

export default CurriculumView;
