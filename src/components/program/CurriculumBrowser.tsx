import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { curricula } from "@/data/programs";
import type { ProgrammeLevel } from "@/types/content";
import CurriculumView from "./CurriculumView";

const levels: ProgrammeLevel[] = ["B.Tech", "M.Tech", "PhD"];
const urlFor = (id: string) => `?curriculum=${id}#curriculum`;

/** The selected curriculum is kept in the URL so that it can be shared. */
const CurriculumBrowser = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const selected =
    curricula.find((item) => item.id === params.get("curriculum")) ??
    curricula[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
      <div className="lg:hidden">
        <label htmlFor="curriculum-select" className="font-semibold">
          Choose a curriculum
        </label>
        <select
          id="curriculum-select"
          className="field mt-2"
          value={selected.id}
          onChange={(event) =>
            navigate(urlFor(event.target.value), {
              state: { keepScroll: true },
            })
          }
        >
          {levels.map((level) => (
            <optgroup key={level} label={level}>
              {curricula
                .filter((item) => item.programme === level)
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>

      <nav aria-label="Curricula" className="hidden lg:block">
        <div className="sticky top-[calc(var(--header-height)+1.5rem)] space-y-6">
          {levels.map((level) => (
            <div key={level}>
              <p className="font-semibold text-primary">{level}</p>
              <ul className="mt-2 border-l border-line">
                {curricula
                  .filter((item) => item.programme === level)
                  .map((item) => {
                    const isSelected = item.id === selected.id;
                    return (
                      <li key={item.id}>
                        <Link
                          to={urlFor(item.id)}
                          state={{ keepScroll: true }}
                          aria-current={isSelected ? "true" : undefined}
                          className={`-ml-px block border-l-2 py-1.5 pl-4 hover:text-accent ${
                            isSelected
                              ? "border-accent font-semibold text-primary"
                              : "border-transparent"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <CurriculumView curriculum={selected} />
    </div>
  );
};

export default CurriculumBrowser;
