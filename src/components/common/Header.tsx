import { lazy, Suspense, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navigation } from "@/data/site";
import { publicUrl } from "@/utils/links";
import { ChevronIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons";

const SearchDialog = lazy(() => import("@/components/search/SearchDialog"));

const Header = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-surface"
      onKeyDown={(event) => event.key === "Escape" && closeMenus()}
    >
      <div className="container-page flex min-h-20 items-center justify-between gap-4 py-2">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3 sm:gap-5"
          aria-label="Department of Artificial Intelligence, IIT Hyderabad"
          onClick={closeMenus}
        >
          <img
            src={publicUrl("/AI-dept-logo.svg")}
            alt=""
            width="64"
            height="58"
            className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
          />
          <img
            src={publicUrl("/images/iith-logo-640.webp")}
            alt=""
            width="640"
            height="209"
            className="h-auto w-32 object-contain sm:w-44"
          />
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map((item) => {
                const isOpen = openMenu === item.path;
                const isCurrent = pathname === item.path;
                const menuId = `menu-${item.path.slice(1)}`;
                return (
                  <li
                    key={item.path}
                    className="relative flex items-center"
                    onMouseEnter={() => setOpenMenu(item.path)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        // Another menu may already be open under the mouse.
                        setOpenMenu((open) =>
                          open === item.path ? null : open,
                        );
                      }
                    }}
                  >
                    <Link
                      to={item.path}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={closeMenus}
                      className={`whitespace-nowrap ml-3 border-b-2 py-2 font-semibold hover:text-accent ${
                        isCurrent
                          ? "border-accent text-primary"
                          : "border-transparent text-ink"
                      }`}
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      aria-label={`${item.title} sections`}
                      onClick={(event) =>
                        // Hover has already opened it for a mouse; the
                        // keyboard (detail 0) toggles.
                        setOpenMenu(
                          isOpen && event.detail === 0 ? null : item.path,
                        )
                      }
                      className="p-2 text-muted hover:text-accent"
                    >
                      <ChevronIcon />
                    </button>
                    <ul
                      id={menuId}
                      hidden={!isOpen}
                      className="absolute right-0 top-full w-64 rounded border border-line bg-surface py-2 shadow-lg"
                    >
                      {item.sections.map((section) => (
                        <li key={section.id}>
                          <Link
                            to={`${item.path}#${section.id}`}
                            onClick={closeMenus}
                            className="block px-4 py-2 hover:bg-tint hover:text-accent"
                          >
                            {section.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              closeMenus();
              setSearchOpen(true);
            }}
            className="rounded p-3 text-primary hover:bg-tint hover:text-accent"
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded p-3 text-primary hover:bg-tint hover:text-accent lg:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Primary"
        hidden={!mobileOpen}
        className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-line lg:hidden"
      >
        <ul className="container-page divide-y divide-line py-2">
          {navigation.map((item) => (
            <li key={item.path} className="py-3">
              <Link
                to={item.path}
                aria-current={pathname === item.path ? "page" : undefined}
                onClick={closeMenus}
                className={`block py-2 text-lg font-semibold ${
                  pathname === item.path
                    ? "text-accent underline underline-offset-4"
                    : "text-primary"
                }`}
              >
                {item.title}
              </Link>
              <ul className="grid sm:grid-cols-2">
                {item.sections.map((section) => (
                  <li key={section.id}>
                    <Link
                      to={`${item.path}#${section.id}`}
                      onClick={closeMenus}
                      className="block py-2 text-muted hover:text-accent"
                    >
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      {searchOpen && (
        <Suspense
          fallback={
            <p role="status" className="sr-only">
              Loading search
            </p>
          }
        >
          <SearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </header>
  );
};

export default Header;
