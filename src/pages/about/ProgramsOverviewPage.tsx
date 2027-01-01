import SmartLink from "@/components/common/SmartLink";
import { programmes } from "@/data/programs";
import PageTemplate from "@/components/layout/PageTemplate";
import { usePageMeta } from "@/hooks/usePageMeta";

const ProgramsOverviewPage = () => {
  usePageMeta(
    "Programs Overview",
    "B.Tech, M.Tech and PhD programs in Artificial Intelligence at IIT Hyderabad.",
    "/about/programs-overview",
  );

  return (
    <PageTemplate
      title="Programs Overview"
      parent={{ title: "About", path: "/about" }}
    >
      <ul className="divide-y divide-line border-y border-line">
        {programmes.map((programme) => (
          <li
            key={programme.id}
            className="grid gap-1 py-5 sm:grid-cols-2 sm:gap-8"
          >
            <SmartLink
              href={`/programs#${programme.id}`}
              className="text-link text-lg"
            >
              {programme.name}
            </SmartLink>
            <span className="text-muted">{programme.duration}</span>
          </li>
        ))}
      </ul>
    </PageTemplate>
  );
};

export default ProgramsOverviewPage;
