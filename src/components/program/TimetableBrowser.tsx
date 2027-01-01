import { useState } from "react";
import { timetable } from "@/data/timetable";
import TimetableCourses from "./TimetableCourses";
import TimetableWeek from "./TimetableWeek";

const TimetableBrowser = () => {
  const [selectedId, setSelectedId] = useState(timetable[0].id);
  const selected =
    timetable.find((group) => group.id === selectedId) ?? timetable[0];
  const unscheduled = selected.courses.filter((course) => !course.slot).length;

  return (
    <>
      <div
        role="group"
        aria-label="Choose a timetable"
        className="flex flex-wrap gap-2"
      >
        {timetable.map((group) => {
          const isSelected = group.id === selected.id;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(group.id)}
              className={`button ${isSelected ? "" : "button-outline"}`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h3
          aria-live="polite"
          className="font-serif text-2xl font-bold text-primary"
        >
          {selected.title}
        </h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-sm border border-primary bg-primary"
            />
            Whole semester
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-sm border border-primary bg-surface"
            />
            Part of the semester
          </li>
        </ul>
      </div>

      <div className="mt-5">
        <TimetableWeek title={selected.title} courses={selected.courses} />
      </div>

      <div className="mt-5 max-w-prose space-y-2 text-sm text-muted">
        <p>
          A semester has six segments. Where two slots or rooms are separated by
          a slash, check with the department which one applies to you.
        </p>
        {unscheduled > 0 && (
          <p>
            {unscheduled === 1
              ? "One course has no slot announced and appears"
              : `${unscheduled} courses have no slot announced and appear`}{" "}
            only in the course details below.
          </p>
        )}
      </div>

      <h4 className="mb-4 mt-10 font-serif text-xl font-bold text-primary">
        Course details
      </h4>
      <TimetableCourses title={selected.title} courses={selected.courses} />
    </>
  );
};

export default TimetableBrowser;
