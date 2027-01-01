import RichText from "@/components/common/RichText";
import type { NewsEntry } from "@/data/updates";
import { formatDate } from "@/utils/dates";
import UpdateEntry from "./UpdateEntry";

/** List items for a `<ul>`, used on the home page and in the archive. */
const NewsList = ({ entries }: { entries: NewsEntry[] }) =>
  entries.map((entry, index) => (
    <li
      key={`${entry.date}-${index}`}
      className="py-4 [overflow-wrap:anywhere]"
    >
      {entry.kind === "sheet" ? (
        <UpdateEntry item={entry} />
      ) : (
        <>
          <time
            dateTime={entry.date}
            className="text-sm font-semibold text-accent"
          >
            {formatDate(entry.date)}
          </time>
          {entry.text.map((text) => (
            <p key={text} className="mt-1">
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
    </li>
  ));

export default NewsList;
