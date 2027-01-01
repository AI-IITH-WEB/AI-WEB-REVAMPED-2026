import DepartmentText from "@/components/about/DepartmentText";
import PageTemplate from "@/components/layout/PageTemplate";
import { usePageMeta } from "@/hooks/usePageMeta";

const DepartmentPage = () => {
  usePageMeta(
    "About the Department",
    "History and mission of the Department of Artificial Intelligence at IIT Hyderabad, founded in 2019.",
    "/about/department",
  );

  return (
    <PageTemplate
      title="About the Department"
      parent={{ title: "About", path: "/about" }}
    >
      <DepartmentText missionHeading="h2" />
    </PageTemplate>
  );
};

export default DepartmentPage;
