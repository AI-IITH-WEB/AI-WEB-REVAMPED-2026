import { type RefObject, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronIcon } from "@/components/common/Icons";
import { slug } from "@/utils/links";

interface Entry {
  id: string;
  text: string;
  level: number;
}

/** Shorter pages do not need an index. */
const MIN_ENTRIES = 3;

/** Lists the headings, giving an id to those that cannot be linked to yet. */
function readHeadings(content: HTMLElement): Entry[] {
  const headings = content.querySelectorAll<HTMLElement>("h2, h3");
  return [...headings].map((heading) => {
    const text = heading.textContent ?? "";
    const section = heading.closest("section[id]");
    const level = Number(heading.tagName[1]);
    if (level === 2 && section?.getAttribute("aria-labelledby") === heading.id)
      return { id: section.id, text, level };
    // A heading whose text changes, such as the chosen curriculum, keeps the
    // id it was first given.
    if (!heading.id) {
      const base = [section?.id, slug(text)].filter(Boolean).join("-");
      let id = base;
      for (let n = 2; document.getElementById(id); n++) id = `${base}-${n}`;
      heading.id = id;
    }
    return { id: heading.id, text, level };
  });
}

const sameEntries = (a: Entry[], b: Entry[]) =>
  a.length === b.length &&
  a.every((entry, i) => entry.id === b[i].id && entry.text === b[i].text);

interface IndexLinksProps {
  entries: Entry[];
  activeId?: string;
  onSelect?: () => void;
}

const IndexLinks = ({ entries, activeId, onSelect }: IndexLinksProps) => {
  const { search } = useLocation();
  return (
    <ul className="border-l-2 border-line text-sm">
      {entries.map((entry) => {
        const isActive = entry.id === activeId;
        return (
          <li key={entry.id}>
            <Link
              to={{ search, hash: entry.id }}
              onClick={onSelect}
              aria-current={isActive ? "location" : undefined}
              className={`-ml-0.5 block border-l-4 py-1.5 pr-2 text-left leading-snug hover:text-accent ${
                entry.level === 3 ? "pl-7" : "pl-3"
              } ${
                isActive
                  ? "border-amber bg-tint font-semibold text-primary"
                  : "border-transparent text-muted"
              }`}
            >
              {entry.text}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

interface PageIndexProps {
  contentRef: RefObject<HTMLElement | null>;
}

/** Index of the page's headings: a side column, or a menu on small screens. */
const PageIndex = ({ contentRef }: PageIndexProps) => {
  const { hash } = useLocation();
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [activeId, setActiveId] = useState<string>();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    // Sets the ids at once, so that ScrollManager can find a #link on arrival.
    readHeadings(content);
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = readHeadings(content);
      setEntries((old) => (old && sameEntries(old, next) ? old : next));

      const line =
        parseFloat(getComputedStyle(document.documentElement).fontSize) * 2 +
        (document.querySelector("header")?.offsetHeight ?? 0);
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      // The heading nearest to the header, which also works where headings
      // sit side by side in columns.
      let active = next[0];
      let nearest = -Infinity;
      for (const entry of next) {
        const element = document.getElementById(entry.id)!;
        const top = Math.round(element.getBoundingClientRect().top);
        // Between headings at the same height, the one that was opened wins.
        const isNearer =
          top > nearest || (top === nearest && hash === `#${entry.id}`);
        if (top <= line && isNearer) {
          active = entry;
          nearest = top;
        }
      }
      setActiveId((atEnd ? next[next.length - 1] : active)?.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    const observer = new MutationObserver(schedule);
    observer.observe(content, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [contentRef, hash]);

  // Holds the space until the headings are read, so the text does not move
  // after a #link has been scrolled to.
  if (!entries) {
    return <div aria-hidden="true" className="h-[2.875rem] w-60 shrink-0" />;
  }
  if (entries.length < MIN_ENTRIES) return null;

  return (
    <>
      <nav
        aria-label="On this page"
        className="sticky top-[calc(var(--header-height)+1.5rem)] hidden max-h-[calc(100vh-var(--header-height)-3rem)] w-60 shrink-0 overflow-y-auto xl:block"
      >
        <p className="mb-3 font-semibold text-primary">On This Page</p>
        <IndexLinks entries={entries} activeId={activeId} />
      </nav>

      <nav
        aria-label="On this page"
        className="rounded-md border border-line border-l-[5px] border-l-amber xl:hidden"
      >
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="page-index-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex min-h-11 w-full items-center justify-between px-4 font-semibold text-primary"
        >
          On This Page
          <span className={menuOpen ? "rotate-180" : ""}>
            <ChevronIcon />
          </span>
        </button>
        <div id="page-index-menu" hidden={!menuOpen} className="px-4 pb-4">
          <IndexLinks
            entries={entries}
            activeId={activeId}
            onSelect={() => setMenuOpen(false)}
          />
        </div>
      </nav>
    </>
  );
};

export default PageIndex;
