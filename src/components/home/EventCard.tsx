import SmartLink from "@/components/common/SmartLink";
import type { EventItem } from "@/types/content";
import { formatDate } from "@/utils/dates";
import SheetImage from "./SheetImage";

interface EventCardProps {
  event: EventItem;
  upcoming: boolean;
}

const EventCard = ({ event, upcoming }: EventCardProps) => (
  <li className="group flex flex-col overflow-hidden rounded-md border border-line bg-surface shadow-sm transition-shadow hover:shadow-lg sm:flex-row">
    <SheetImage
      src={event.image}
      alt=""
      className="h-64 w-full shrink-0 bg-primary-dark object-contain sm:h-auto sm:max-h-80 sm:w-52"
    />
    <div className="min-w-0 flex-1 border-t-[5px] border-amber p-5 sm:border-l-[5px] sm:border-t-0 sm:p-6">
      <p className="text-left text-sm font-semibold text-accent">
        {upcoming && (
          <span className="mr-2 rounded-full bg-amber px-2.5 py-0.5 text-primary-dark">
            Upcoming
          </span>
        )}
        {formatDate(event.date)}
        {event.endDate && ` to ${formatDate(event.endDate)}`}
      </p>
      <h3 className="mt-2">
        {event.link ? (
          <SmartLink href={event.link}>{event.title}</SmartLink>
        ) : (
          event.title
        )}
      </h3>
      {event.venue && (
        <p className="mt-1 text-sm text-muted">Venue: {event.venue}</p>
      )}
      {event.description && (
        <p className="mt-3 whitespace-pre-line">{event.description}</p>
      )}
    </div>
  </li>
);

export default EventCard;
