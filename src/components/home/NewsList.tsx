import RichText from "@/components/common/RichText";
import type { NewsEntry } from "@/data/updates";
import { formatDate } from "@/utils/dates";
import DateTile from "./DateTile";
import UpdateEntry from "./UpdateEntry";

/** List items for a `<ul>`, used on the home page and in the archive. */
const NewsList = ({
  entries,
  tiles = false,
}: {
  entries: NewsEntry[];
  /** Shows dates as calendar tiles, as on the home page. */
  tiles?: boolean;
}) =>
  entries.map((entry, index) => (
    <li
      key={`${entry.date}-${index}`}
      className="flex gap-4 py-4 [overflow-wrap:anywhere]"
    >
      {tiles && <DateTile date={entry.date} />}
      <div className="min-w-0 flex-1">
        {entry.kind === "sheet" ? (
          <UpdateEntry item={entry} showDate={!tiles} />
        ) : (
          <>
            {!tiles && (
              <time
                dateTime={entry.date}
                className="text-sm font-semibold text-accent"
              >
                {formatDate(entry.date)}
              </time>
            )}
            {entry.text.map((text) => (
              <p key={text} className="mt-1 first:mt-0">
                <RichText text={text} />
              </p>
            ))}
            {entry.items && (
              <ul className="prose-list mt-2">
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </li>
  ));

export default NewsList;
