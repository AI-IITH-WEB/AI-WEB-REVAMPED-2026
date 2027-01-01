import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchBox from "@/components/search/SearchBox";
import { logos, navigation } from "@/data/site";
import { publicUrl } from "@/utils/links";
import { ChevronIcon } from "./Icons";

/** Two rows that stay at the top: logos with search, then the page links. */
const Header = () => {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeMenu = () => setOpenMenu(null);

  return (
    <header
      className="sticky top-0 z-20 border-t-4 border-amber bg-surface"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <div className="container-page flex h-[var(--header-row-1)] items-center gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0 justify-self-start"
        >
          <img
            {...logos.institute}
            src={publicUrl(logos.institute.src)}
            className="h-8 w-auto object-contain sm:h-14"
          />
        </Link>
        <Link to="/" onClick={closeMenu} className="shrink-0">
          <img
            {...logos.department}
            src={publicUrl(logos.department.src)}
            className="h-10 w-auto object-contain sm:h-16"
          />
        </Link>
        <SearchBox />
      </div>

      <nav
        aria-label="Primary"
        className="on-dark border-b-4 border-amber bg-primary text-surface"
      >
        <ul className="mx-auto flex h-[var(--header-row-2)] max-w-[88rem] items-stretch justify-between px-2 text-[clamp(0.7rem,3.3vw,0.8125rem)] sm:justify-start sm:gap-4 sm:px-5 sm:text-base">
          {navigation.map((item) => {
            const isCurrent =
              pathname === item.path || pathname.startsWith(`${item.path}/`);
            const isOpen = openMenu === item.path;
            const menuId = `menu-${item.path.slice(1)}`;
            return (
              <li
                key={item.path}
                className="relative flex items-stretch"
                onMouseEnter={() => item.children && setOpenMenu(item.path)}
                onMouseLeave={closeMenu}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpenMenu((open) => (open === item.path ? null : open));
                  }
                }}
              >
                <Link
                  to={item.path}
                  aria-current={pathname === item.path ? "page" : undefined}
                  onClick={closeMenu}
                  className={`flex items-center whitespace-nowrap px-0.5 font-semibold hover:text-amber-light focus-visible:-outline-offset-4 sm:px-3 ${
                    isCurrent
                      ? "text-amber-light shadow-[inset_0_-4px_0_var(--color-amber-light)]"
                      : ""
                  }`}
                >
                  {item.title}
                </Link>
                {item.children && (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={menuId}
                      aria-label={`${item.title} menu`}
                      onClick={(event) =>
                        // Hover has already opened it for a mouse; the
                        // keyboard (detail 0) toggles.
                        setOpenMenu(
                          isOpen && event.detail === 0 ? null : item.path,
                        )
                      }
                      className="flex min-w-6 items-center justify-center hover:text-amber-light focus-visible:-outline-offset-4"
                    >
                      <ChevronIcon />
                    </button>
                    <ul
                      id={menuId}
                      hidden={!isOpen}
                      className="absolute left-0 top-full w-64 rounded-b-md border border-t-4 border-line border-t-amber bg-surface py-2 text-base text-ink shadow-xl"
                    >
                      {item.children.map((child) => (
                        <li key={child.path}>
                          <Link
                            to={child.path}
                            aria-current={
                              pathname === child.path ? "page" : undefined
                            }
                            onClick={closeMenu}
                            className={`block px-4 py-2.5 hover:bg-tint hover:text-accent focus-visible:-outline-offset-4 focus-visible:outline-accent ${
                              pathname === child.path
                                ? "font-semibold text-primary"
                                : ""
                            }`}
                          >
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
