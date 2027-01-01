import DepartmentStatement from "@/components/about/DepartmentStatement";
import DepartmentText from "@/components/about/DepartmentText";
import SmartLink from "@/components/common/SmartLink";
import HomeCard from "@/components/home/HomeCard";
import NewsList from "@/components/home/NewsList";
import TalkEntry from "@/components/home/TalkEntry";
import UpdateEntry from "@/components/home/UpdateEntry";
import { HOME_LIMIT, news, research, splitTalks } from "@/data/updates";
import { useNow } from "@/hooks/useNow";
import { usePageMeta } from "@/hooks/usePageMeta";

const HomePage = () => {
  usePageMeta(
    "Home",
    "News, research highlights and talks at the Department of Artificial Intelligence, IIT Hyderabad.",
    "/",
  );
  const { upcoming, recent } = splitTalks(useNow());
  const latestResearch = research.slice(0, HOME_LIMIT);
  const recentTalks = recent.slice(0, HOME_LIMIT);

  return (
    <div className="container-page space-y-10 py-8 sm:py-10">
      <div className="space-y-5">
        <h1>Department of Artificial Intelligence</h1>
        <DepartmentStatement />
      </div>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">About the Department</h2>
        <div className="mt-5">
          <DepartmentText />
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        <HomeCard
          id="news"
          title="News"
          bar="border-t-amber"
          isEmpty={news.length === 0}
          footer={<SmartLink href="/news/archive">Archived News</SmartLink>}
        >
          <NewsList entries={news.slice(0, HOME_LIMIT)} />
        </HomeCard>

        <HomeCard
          id="research-highlights"
          title="Research Highlights"
          bar="border-t-primary"
          isEmpty={latestResearch.length === 0}
        >
          {latestResearch.map((item) => (
            <li key={`${item.date}-${item.title}`} className="py-4">
              <UpdateEntry item={item} />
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

        <HomeCard
          id="recent-talks"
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
  );
};

export default HomePage;
