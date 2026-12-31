import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/common/Icons";
import SmartLink from "@/components/common/SmartLink";
import { searchSite } from "@/utils/searchIndex";

const SearchDialog = ({ onClose }: { onClose: () => void }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = searchSite(query);
  const hasQuery = query.trim() !== "";

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the department website"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="mx-auto mt-20 w-[min(40rem,calc(100vw-2rem))] rounded border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/50"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label htmlFor="site-search" className="font-semibold">
              Search people, courses and pages
            </label>
            <input
              id="site-search"
              type="search"
              autoComplete="off"
              autoFocus
              maxLength={100}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="field mt-2"
            />
          </div>
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="rounded p-3 text-primary hover:bg-tint hover:text-accent"
          >
            <CloseIcon />
          </button>
        </div>

        <p role="status" className="mt-3 text-sm text-muted">
          {!hasQuery && "Try a name, a research topic or a course code."}
          {hasQuery &&
            results.length === 0 &&
            "No matches. Check the spelling or try fewer words."}
          {results.length > 0 &&
            `${results.length} ${results.length === 1 ? "result" : "results"}${
              results.length === 20 ? " shown, add a word to narrow down" : ""
            }`}
        </p>

        {results.length > 0 && (
          <ul
            className="mt-3 max-h-[50vh] divide-y divide-line overflow-y-auto"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) onClose();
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
    </dialog>
  );
};

export default SearchDialog;
