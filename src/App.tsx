import { Navigate, Route, Routes } from "react-router-dom";
import LegacyRedirect from "@/components/common/LegacyRedirect";
import Layout from "@/components/layout/Layout";
import { legacyRedirects } from "@/data/site";
import AboutPage from "@/pages/AboutPage";
import AdmissionsPage from "@/pages/AdmissionsPage";
import ContactPage from "@/pages/ContactPage";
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
        {/* There is no separate home page in this phase. */}
        <Route index element={<Navigate to="/about" replace />} />
        <Route path="about" element={<AboutPage />} />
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
