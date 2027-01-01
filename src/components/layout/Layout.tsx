import { Outlet } from "react-router-dom";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import BackToTop from "./BackToTop";
import ScrollManager from "./ScrollManager";

const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <a
      href="#main"
      className="sr-only bg-primary px-4 py-3 text-surface focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30"
    >
      Skip to main content
    </a>
    <Header />
    <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
      <Outlet />
    </main>
    <Footer />
    <BackToTop />
    <ScrollManager />
  </div>
);

export default Layout;
