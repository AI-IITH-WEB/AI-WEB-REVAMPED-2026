import type {
  ArchivedNews,
  EventItem,
  NewsItem,
  SheetData,
  Talk,
} from "@/types/content";
import eventsArchive from "./eventsArchive.json";
import archive from "./newsArchive.json";
import sheetData from "./sheets.json";
import talksArchive from "./talksArchive.json";

const sheets = sheetData as SheetData;

/** How many entries each home page card shows. */
export const HOME_LIMIT = 5;
export const HOME_EVENTS = 4;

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

/** Workshops and competitions. Talks have their own cards. */
export const events = [
  ...sheets.events,
  ...(eventsArchive as EventItem[]),
].sort(latestFirst);

/** True until the end of the event's last day in India. */
export const isUpcoming = (event: EventItem, now: number) =>
  Date.parse(`${event.endDate ?? event.date}T24:00:00+05:30`) > now;

const talks: Talk[] = [...sheets.talks, ...talksArchive];

/** Sheet times are in IST, whatever the visitor's time zone. */
export const talkStart = (talk: Talk) =>
  Date.parse(`${talk.date}T${talk.startTime}:00+05:30`);
export const talkEnd = (talk: Talk) =>
  Date.parse(`${talk.date}T${talk.endTime}:00+05:30`);

export function splitTalks(now: number) {
  const byStart = [...talks].sort((a, b) => talkStart(a) - talkStart(b));
  return {
    upcoming: byStart.filter((talk) => talkEnd(talk) > now),
    recent: byStart.filter((talk) => talkEnd(talk) <= now).reverse(),
  };
}
