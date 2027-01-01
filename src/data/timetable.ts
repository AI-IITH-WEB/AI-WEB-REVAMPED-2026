import type { TimetableCourse, TimetableGroup } from "@/types/content";
import timetableData from "./timetable.json";

/** Update this together with timetable.json every semester. */
export const TIMETABLE_TERM = "Fall 2026";

export const timetable: TimetableGroup[] = timetableData;

export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
] as const;

/** Start and end of each teaching period. Lunch falls after the fourth. */
export const periods = [
  { start: "9:00", end: "10:00" },
  { start: "10:00", end: "11:00" },
  { start: "11:00", end: "12:00" },
  { start: "12:00", end: "13:00" },
  { start: "14:30", end: "16:00" },
  { start: "16:00", end: "17:30" },
];

/**
 * Institute slot chart: the slots taught on each day, one per period.
 * AN2 is the Tuesday afternoon laboratory slot, covering both periods.
 */
const slotChart: string[][][] = [
  [["A"], ["B"], ["C"], ["D"], ["P"], ["Q"]],
  [["D"], ["E"], ["F"], ["G"], ["R", "AN2"], ["S", "AN2"]],
  [["B"], ["C"], ["A"], ["G"], ["F"], []],
  [["C"], ["A"], ["B"], ["E"], ["Q"], ["P"]],
  [["E"], ["F"], ["D"], ["G"], ["S"], ["R"]],
];

const slotsOf = (course: TimetableCourse) => course.slot?.split("/") ?? [];

/** Courses meeting on a day (0 is Monday) in a period (0 is 9:00). */
export const coursesAt = (
  courses: TimetableCourse[],
  day: number,
  period: number,
) =>
  courses.filter((course) =>
    slotsOf(course).some((slot) => slotChart[day][period].includes(slot)),
  );

/** Slot F is a one-hour class even in the longer Wednesday period. */
export const periodTime = (day: number, period: number) =>
  day === 2 && period === 4
    ? "14:30–15:30"
    : `${periods[period].start}–${periods[period].end}`;

export const isFullSemester = (course: TimetableCourse) =>
  course.segments === undefined || course.segments === "1-6";
