import { Route, Routes } from "react-router-dom";
import LegacyRedirect from "@/components/common/LegacyRedirect";
import Layout from "@/components/layout/Layout";
import { contentPages } from "@/data/departmentPages";
import { legacyRedirects } from "@/data/site";
import AboutPage from "@/pages/AboutPage";
import DepartmentPage from "@/pages/about/DepartmentPage";
import HodMessagePage from "@/pages/about/HodMessagePage";
import LogoPage from "@/pages/about/LogoPage";
import ProgramsOverviewPage from "@/pages/about/ProgramsOverviewPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import ContactPage from "@/pages/ContactPage";
import ContentPage from "@/pages/ContentPage";
import HomePage from "@/pages/HomePage";
import NewsArchivePage from "@/pages/NewsArchivePage";
import NotFoundPage from "@/pages/NotFoundPage";
import PeoplePage from "@/pages/PeoplePage";
import ProgramsPage from "@/pages/ProgramsPage";

/** The existing site links both to "/faculty/" and "/faculty/index.html". */
const legacyRoutes = Object.entries(legacyRedirects).flatMap(([from, to]) =>
  from.endsWith("/index.html")
    ? [{ from, to }]
    : [
        { from, to },
        { from: `${from}/index.html`, to },
      ],
);

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="about/department" element={<DepartmentPage />} />
        <Route path="about/hod-message" element={<HodMessagePage />} />
        <Route
          path="about/programs-overview"
          element={<ProgramsOverviewPage />}
        />
        <Route path="about/logo" element={<LogoPage />} />
        <Route path="news/archive" element={<NewsArchivePage />} />
        {/* The key gives every page its own index and scroll state. */}
        {contentPages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<ContentPage key={page.path} page={page} />}
          />
        ))}
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="people" element={<PeoplePage />} />
        <Route path="admissions" element={<AdmissionsPage />} />
        <Route path="contact" element={<ContactPage />} />
        {legacyRoutes.map(({ from, to }) => (
          <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
