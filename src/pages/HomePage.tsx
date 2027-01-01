import DepartmentStatement from "@/components/about/DepartmentStatement";
import DepartmentText from "@/components/about/DepartmentText";
import SmartLink from "@/components/common/SmartLink";
import DateTile from "@/components/home/DateTile";
import EventCard from "@/components/home/EventCard";
import HomeBanner from "@/components/home/HomeBanner";
import HomeCard from "@/components/home/HomeCard";
import NewsList from "@/components/home/NewsList";
import TalkEntry from "@/components/home/TalkEntry";
import ResearchAreas from "@/components/home/ResearchAreas";
import UpdateEntry from "@/components/home/UpdateEntry";
import {
  events,
  HOME_EVENTS,
  HOME_LIMIT,
  isUpcoming,
  news,
  research,
  splitTalks,
} from "@/data/updates";
import { useNow } from "@/hooks/useNow";
import { usePageMeta } from "@/hooks/usePageMeta";

const HomePage = () => {
  usePageMeta(
    "Home",
    "News, research highlights, events and talks at the Department of Artificial Intelligence, IIT Hyderabad.",
    "/",
  );
  const now = useNow();
  const { upcoming, recent } = splitTalks(now);
  const latestResearch = research.slice(0, HOME_LIMIT);
  const recentTalks = recent.slice(0, HOME_LIMIT);

  return (
    <>
      <HomeBanner />

      <div className="container-page space-y-10 py-10">
        <DepartmentStatement />
        <section id="about" aria-labelledby="about-title">
          <h2 id="about-title">About the Department</h2>
          <div className="mt-5">
            <DepartmentText showPhoto={false} />
          </div>
        </section>
      </div>

      <div className="border-y border-line bg-tint">
        <div className="container-page grid gap-6 py-12 md:grid-cols-2 lg:gap-8">
          <HomeCard
            id="news"
            title="News"
            bar="border-t-amber"
            isEmpty={news.length === 0}
            footer={<SmartLink href="/news/archive">Archived News</SmartLink>}
          >
            <NewsList entries={news.slice(0, HOME_LIMIT)} tiles />
          </HomeCard>

          <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
            <HomeCard
              id="research-highlights"
              title="Research Highlights"
              bar="border-t-primary"
              isEmpty={latestResearch.length === 0}
              footer={<ResearchAreas />}
            >
              {latestResearch.map((item) => (
                <li
                  key={`${item.date}-${item.title}`}
                  className="flex gap-4 py-4"
                >
                  <DateTile date={item.date} />
                  <div className="min-w-0 flex-1">
                    <UpdateEntry item={item} showDate={false} />
                  </div>
                </li>
              ))}
            </HomeCard>

            <HomeCard
              id="upcoming-talks"
              title="Upcoming Talks"
              bar="border-t-accent"
              isEmpty={upcoming.length === 0}
            >
              {upcoming.map((talk) => (
                <TalkEntry
                  key={`${talk.date}-${talk.startTime}-${talk.title}`}
                  talk={talk}
                  open
                />
              ))}
            </HomeCard>
          </div>
        </div>
      </div>

      <section
        id="events"
        aria-labelledby="events-title"
        className="container-page py-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="events-title">Events</h2>
          <SmartLink href="/events">All Events</SmartLink>
        </div>
        <ul className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {events.slice(0, HOME_EVENTS).map((event) => (
            <EventCard
              key={`${event.date}-${event.title}`}
              event={event}
              upcoming={isUpcoming(event, now)}
            />
          ))}
        </ul>
      </section>

      <div className="border-t border-line bg-tint">
        <div className="container-page py-12">
          <HomeCard
            id="recent-talks"
            columns
            title="Recent Talks"
            bar="border-t-amber"
            isEmpty={recentTalks.length === 0}
          >
            {recentTalks.map((talk) => (
              <TalkEntry
                key={`${talk.date}-${talk.startTime}-${talk.title}`}
                talk={talk}
                open={false}
              />
            ))}
          </HomeCard>
        </div>
      </div>
    </>
  );
};

export default HomePage;
