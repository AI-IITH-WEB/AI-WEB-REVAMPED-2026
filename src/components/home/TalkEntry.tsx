import type { Talk } from "@/types/content";
import { formatTime, formatWeekday } from "@/utils/dates";
import SheetImage from "./SheetImage";

interface TalkEntryProps {
  talk: Talk;
  /** Whether the abstract starts open. */
  open: boolean;
}

const TalkEntry = ({ talk, open }: TalkEntryProps) => (
  <li className="flex gap-4 py-4 [overflow-wrap:anywhere]">
    <SheetImage
      src={talk.photo}
      alt={`Portrait of ${talk.speaker}`}
      className="h-24 w-20 shrink-0 rounded border border-line object-cover"
    />
    <div className="min-w-0 flex-1">
      <h3>{talk.title}</h3>
      <p className="mt-1">
        <span className="font-semibold">{talk.speaker}</span>
        {talk.affiliation && `, ${talk.affiliation}`}
      </p>
      <p className="mt-1 text-sm text-muted">
        <time dateTime={`${talk.date}T${talk.startTime}+05:30`}>
          {formatWeekday(talk.date)}, {formatTime(talk.startTime)} to{" "}
          {formatTime(talk.endTime)} IST
        </time>
      </p>
      {talk.venue && <p className="text-sm text-muted">Venue: {talk.venue}</p>}
      {talk.abstract && (
        <details open={open} className="mt-2">
          <summary className="cursor-pointer font-semibold text-primary hover:text-accent">
            Abstract
          </summary>
          <p className="mt-1 whitespace-pre-line">{talk.abstract}</p>
        </details>
      )}
    </div>
  </li>
);

export default TalkEntry;
