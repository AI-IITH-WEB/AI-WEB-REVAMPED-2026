import type { ArchivedNews, NewsItem, SheetData, Talk } from "@/types/content";
import archive from "./newsArchive.json";
import sheetData from "./sheets.json";

const sheets = sheetData as SheetData;

/** How many entries each home page card shows. */
export const HOME_LIMIT = 5;

export type NewsEntry =
  (NewsItem & { kind: "sheet" }) | (ArchivedNews & { kind: "archive" });

const latestFirst = (a: { date: string }, b: { date: string }) =>
  b.date.localeCompare(a.date);

/** News from the sheet together with everything published before it. */
export const news: NewsEntry[] = [
  ...sheets.news.map((item) => ({ ...item, kind: "sheet" as const })),
  ...(archive as ArchivedNews[]).map((item) => ({
    ...item,
    kind: "archive" as const,
  })),
].sort(latestFirst);

export const research = [...sheets.research].sort(latestFirst);

/** Sheet times are in IST, whatever the visitor's time zone. */
export const talkStart = (talk: Talk) =>
  Date.parse(`${talk.date}T${talk.startTime}:00+05:30`);
export const talkEnd = (talk: Talk) =>
  Date.parse(`${talk.date}T${talk.endTime}:00+05:30`);

export function splitTalks(now: number) {
  const byStart = [...sheets.talks].sort((a, b) => talkStart(a) - talkStart(b));
  return {
    upcoming: byStart.filter((talk) => talkEnd(talk) > now),
    recent: byStart.filter((talk) => talkEnd(talk) <= now).reverse(),
  };
}
