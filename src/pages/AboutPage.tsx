import { Navigate, useLocation } from "react-router-dom";
import DepartmentStatement from "@/components/about/DepartmentStatement";
import PageTemplate from "@/components/layout/PageTemplate";
import { aboutAnchors } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const AboutPage = () => {
  const { hash } = useLocation();
  usePageMeta(
    "About",
    "The Department of Artificial Intelligence at IIT Hyderabad places particular emphasis on rigorous mathematical training.",
    "/about",
  );

  if (hash in aboutAnchors) return <Navigate to={aboutAnchors[hash]} replace />;

  return (
    <PageTemplate title="Department of Artificial Intelligence" label="About">
      <DepartmentStatement />
    </PageTemplate>
  );
};

export default AboutPage;
