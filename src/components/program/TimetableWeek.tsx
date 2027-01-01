import { Fragment, useState } from "react";
import {
  coursesAt,
  days,
  isFullSemester,
  periods,
  periodTime,
} from "@/data/timetable";
import type { TimetableCourse } from "@/types/content";

interface ClassBlockProps {
  course: TimetableCourse;
  /** Shown when the class does not fill the column it sits in. */
  time?: string;
}

const ClassBlock = ({ course, time }: ClassBlockProps) => {
  const full = isFullSemester(course);
  return (
    <div
      className={`rounded border border-primary px-3 py-2.5 text-sm leading-snug ${
        full ? "bg-primary text-surface" : "bg-surface text-ink"
      }`}
    >
      <p className={full ? "text-on-primary" : "text-muted"}>
        {course.code && `${course.code}, `}slot {course.slot}
      </p>
      <p className="mt-0.5 font-semibold">{course.name}</p>
      {course.venue && (
        <p className="mt-1 [overflow-wrap:anywhere]">
          {course.venue.split("/").map((room, index) => (
            <Fragment key={room}>
              {index > 0 && (
                <>
                  /<wbr />
                </>
              )}
              {room}
            </Fragment>
          ))}
        </p>
      )}
      {time && <p className="mt-1">{time}</p>}
      {!full && course.segments && (
        <p className="mt-1 font-medium text-accent">
          Segments {course.segments.replace("-", "–")}
        </p>
      )}
    </div>
  );
};

interface TimetableWeekProps {
  title: string;
  courses: TimetableCourse[];
}

/** A weekly grid on wide screens; one day at a time on narrow ones. */
const TimetableWeek = ({ title, courses }: TimetableWeekProps) => {
  const [openDay, setOpenDay] = useState(0);
  const classes = periods
    .map((_, index) => ({
      time: periodTime(openDay, index),
      courses: coursesAt(courses, openDay, index),
    }))
    .filter((entry) => entry.courses.length > 0);

  return (
    <>
      <table className="hidden w-full table-fixed border-collapse bg-surface lg:table">
        <caption className="sr-only">Weekly timetable: {title}</caption>
        <thead>
          <tr className="text-sm text-primary">
            <th scope="col" className="w-32 border border-line p-3 text-left">
              Day
            </th>
            {periods.map((period, index) => (
              <th
                key={period.start}
                scope="col"
                className={`border border-line p-3 text-left tabular-nums ${
                  index === 4 ? "border-l-4" : ""
                }`}
              >
                {period.start}–{period.end}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map((day, dayIndex) => (
            <tr key={day} className="align-top">
              <th
                scope="row"
                className="border border-line p-3 text-left font-semibold text-primary"
              >
                {day}
              </th>
              {periods.map((period, index) => (
                <td
                  key={period.start}
                  className={`h-20 border border-line p-1.5 ${
                    index === 4 ? "border-l-4" : ""
                  }`}
                >
                  <div className="space-y-1.5">
                    {coursesAt(courses, dayIndex, index).map((course) => (
                      <ClassBlock
                        key={`${course.code}-${course.name}`}
                        course={course}
                        time={
                          dayIndex === 2 && index === 4
                            ? periodTime(dayIndex, index)
                            : undefined
                        }
                      />
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="lg:hidden">
        <div
          role="group"
          aria-label="Choose a day"
          className="grid grid-cols-5 border border-primary rounded overflow-hidden divide-x divide-primary"
        >
          {days.map((day, index) => (
            <button
              key={day}
              type="button"
              aria-label={day}
              aria-pressed={index === openDay}
              onClick={() => setOpenDay(index)}
              className={`min-h-11 font-semibold focus-visible:-outline-offset-4 ${
                index === openDay
                  ? "bg-primary text-surface"
                  : "bg-surface text-primary"
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h4 className="mt-5 font-semibold text-primary">{days[openDay]}</h4>
          {classes.length === 0 ? (
            <p className="mt-3 text-muted">No classes listed</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {classes.map((entry) => (
                <li
                  key={entry.time}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3"
                >
                  <p className="pt-2.5 text-sm tabular-nums">{entry.time}</p>
                  <div className="space-y-2">
                    {entry.courses.map((course) => (
                      <ClassBlock
                        key={`${course.code}-${course.name}`}
                        course={course}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default TimetableWeek;
