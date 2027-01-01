import { useState } from "react";
import { SearchIcon } from "@/components/common/Icons";
import SmartLink from "@/components/common/SmartLink";
import { searchSite } from "@/utils/searchIndex";

const LIMIT = 20;

/** Header search: results appear under the box while typing. */
const SearchBox = () => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const hasQuery = query.trim() !== "";
  const results = open ? searchSite(query, LIMIT) : [];

  return (
    <search
      className="relative min-w-0 flex-1 sm:w-full sm:max-w-xs sm:justify-self-end"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <label htmlFor="site-search" className="sr-only">
        Search people, courses and pages
      </label>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
        <SearchIcon />
      </span>
      <input
        id="site-search"
        type="search"
        placeholder="Search"
        autoComplete="off"
        maxLength={100}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        className="field rounded-full pl-9 pr-2 placeholder:text-[#6b7280]"
      />

      {open && hasQuery && (
        // Focusable, so that a click inside does not count as leaving.
        <div
          tabIndex={-1}
          className="absolute right-0 top-full z-10 mt-2 w-[min(36rem,calc(100vw-2.5rem))] rounded-md border border-t-4 border-line border-t-amber bg-surface p-4 shadow-xl"
        >
          <p role="status" className="text-sm text-muted">
            {results.length === 0
              ? "No matches. Check the spelling or try fewer words."
              : `${results.length} ${results.length === 1 ? "result" : "results"}${
                  results.length === LIMIT
                    ? " shown, add a word to narrow down"
                    : ""
                }`}
          </p>
          {results.length > 0 && (
            <ul
              className="mt-2 max-h-[55vh] divide-y divide-line overflow-y-auto"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) {
                  setOpen(false);
                  setQuery("");
                }
              }}
            >
              {results.map((result) => (
                <li
                  key={`${result.title}-${result.detail}-${result.href}`}
                  className="py-3"
                >
                  <SmartLink href={result.href}>{result.title}</SmartLink>
                  <p className="line-clamp-2 text-sm text-muted">
                    {result.detail}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </search>
  );
};

export default SearchBox;
