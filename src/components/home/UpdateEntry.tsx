import SmartLink from "@/components/common/SmartLink";
import type { NewsItem, ResearchItem } from "@/types/content";
import { formatDate } from "@/utils/dates";
import SheetImage from "./SheetImage";

/** A News or Research row of the Google Sheet. */
const UpdateEntry = ({
  item,
  showDate = true,
}: {
  item: NewsItem | ResearchItem;
  showDate?: boolean;
}) => (
  <>
    {showDate && (
      <time dateTime={item.date} className="text-sm font-semibold text-accent">
        {formatDate(item.date)}
      </time>
    )}
    <h3 className="mt-1">
      {item.link ? (
        <SmartLink href={item.link}>{item.title}</SmartLink>
      ) : (
        item.title
      )}
    </h3>
    {"authors" in item && item.authors && (
      <p className="mt-1 text-sm text-muted">{item.authors}</p>
    )}
    <SheetImage
      src={item.image}
      alt=""
      className="mt-3 h-auto max-h-56 w-auto max-w-full rounded border border-line"
    />
    {item.description && (
      <p className="mt-2 whitespace-pre-line">{item.description}</p>
    )}
  </>
);

export default UpdateEntry;
