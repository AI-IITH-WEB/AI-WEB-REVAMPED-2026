import { formatDate } from "@/utils/dates";

/** Calendar-style date. */
const DateTile = ({
  date,
  showYear = true,
}: {
  date: string;
  showYear?: boolean;
}) => {
  const [day, month, year] = formatDate(date).split(" ");
  return (
    <time
      dateTime={showYear ? date : date.slice(5)}
      className="w-16 shrink-0 self-start overflow-hidden rounded-md border border-primary bg-surface text-center leading-tight text-primary"
    >
      <span className="block pt-1.5 text-2xl font-bold">{day}</span>{" "}
      <span className="block pb-1 text-sm font-semibold">{month}</span>{" "}
      {showYear && (
        <span className="block bg-primary py-0.5 text-xs font-semibold text-surface">
          {year}
        </span>
      )}
    </time>
  );
};

export default DateTile;
