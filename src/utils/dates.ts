const format = (options: Intl.DateTimeFormatOptions, locale = "en-IN") =>
  new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });

const day = format({ day: "numeric", month: "short", year: "numeric" });
const month = format({ month: "short", year: "numeric" });
const weekday = format(
  { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  "en-GB",
);

/** "2026-12-31" becomes "31 Dec 2026"; "2022-10" becomes "Oct 2022". */
export const formatDate = (date: string) =>
  (date.length === 7 ? month : day).format(new Date(date));

export const formatWeekday = (date: string) => weekday.format(new Date(date));

/** "15:30" becomes "3:30 PM". */
export const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":");
  return `${Number(hours) % 12 || 12}:${minutes} ${Number(hours) < 12 ? "AM" : "PM"}`;
};
