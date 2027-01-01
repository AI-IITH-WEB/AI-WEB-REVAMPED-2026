import { Link } from "react-router-dom";
import { DEPARTMENT, INSTITUTE } from "@/data/site";
import { publicUrl } from "@/utils/links";

const shortcuts = [
  { label: "News", to: "#news" },
  { label: "Research", to: "#research-highlights" },
  { label: "Events", to: "#events" },
  { label: "Talks", to: "#upcoming-talks" },
];

const HomeBanner = () => (
  <div className="on-dark relative isolate flex min-h-[30rem] items-end bg-primary-dark sm:min-h-[26rem]">
    <img
      src={publicUrl("/images/iith-building-1600.webp")}
      srcSet={`${publicUrl("/images/iith-building-800.webp")} 800w, ${publicUrl("/images/iith-building-1600.webp")} 1600w`}
      sizes="100vw"
      width="1600"
      height="1067"
      alt="Seven-storey academic building on the IIT Hyderabad campus, with a paved path and palm trees in front"
      className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_70%]"
    />
    <div className="container-page">
      <div className="max-w-3xl border-l-[6px] border-amber bg-[rgb(26_29_77_/_0.92)] px-5 py-6 sm:px-8 sm:py-8">
        <p className="text-left font-semibold text-amber-light">{INSTITUTE}</p>
        <h1 className="mt-1 text-surface">{DEPARTMENT}</h1>
        <nav aria-label="Home page sections" className="mt-5">
          <ul className="flex flex-wrap gap-3">
            {shortcuts.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex min-h-11 items-center rounded-full border border-surface px-5 font-semibold text-surface transition-colors hover:border-amber hover:bg-amber hover:text-primary-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </div>
);

export default HomeBanner;
