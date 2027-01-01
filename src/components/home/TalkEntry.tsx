import SmartLink from "@/components/common/SmartLink";
import type { Talk } from "@/types/content";
import { formatTime, formatWeekday } from "@/utils/dates";
import DateTile from "./DateTile";
import SheetImage from "./SheetImage";

interface TalkEntryProps {
  talk: Talk;
  /** Whether the abstract starts open. */
  open: boolean;
}

const TalkEntry = ({ talk, open }: TalkEntryProps) => (
  <li className="flex gap-4 py-5 [overflow-wrap:anywhere]">
    <DateTile date={talk.date} showYear={!talk.dateText} />
    <div className="min-w-0 flex-1">
      <h3>
        {talk.link ? (
          <SmartLink href={talk.link}>{talk.title}</SmartLink>
        ) : (
          talk.title
        )}
      </h3>
      <div className="mt-2 flex items-center gap-3">
        <SheetImage
          src={talk.photo}
          alt={`Portrait of ${talk.speaker}`}
          className="h-20 w-[4.5rem] shrink-0 rounded border border-line object-cover"
        />
        <div className="min-w-0">
          <p className="text-left">
            <span className="font-semibold">{talk.speaker}</span>
            {talk.affiliation && `, ${talk.affiliation}`}
          </p>
          <p className="text-left text-sm text-muted">
            {talk.dateText ?? (
              <time dateTime={`${talk.date}T${talk.startTime}+05:30`}>
                {formatWeekday(talk.date)}, {formatTime(talk.startTime)} to{" "}
                {formatTime(talk.endTime)} IST
              </time>
            )}
          </p>
          {talk.venue && (
            <p className="text-sm text-muted">Venue: {talk.venue}</p>
          )}
          {talk.host && (
            <p className="text-sm text-muted">Host faculty: {talk.host}</p>
          )}
        </div>
      </div>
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
