import Section from "@/components/common/Section";
import NewsList from "@/components/home/NewsList";
import PageTemplate from "@/components/layout/PageTemplate";
import { news } from "@/data/updates";
import { usePageMeta } from "@/hooks/usePageMeta";

const years = [...new Set(news.map((entry) => entry.date.slice(0, 4)))];

const NewsArchivePage = () => {
  usePageMeta(
    "News Archive",
    "All news published by the Department of Artificial Intelligence, IIT Hyderabad.",
    "/news/archive",
  );

  return (
    <PageTemplate title="News Archive">
      {years.map((year) => (
        <Section key={year} id={`news-${year}`} title={year}>
          <ul className="-mt-2 divide-y divide-line">
            <NewsList
              entries={news.filter((entry) => entry.date.startsWith(year))}
            />
          </ul>
        </Section>
      ))}
    </PageTemplate>
  );
};

export default NewsArchivePage;
