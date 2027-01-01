import { Link } from "react-router-dom";
import { departmentPages } from "@/data/departmentPages";
import { slug } from "@/utils/links";

const groups = ["/foundation-research", "/applied-research"].flatMap((path) =>
  departmentPages.filter((page) => page.path === path),
);

/** Links to every area on the two research pages. */
const ResearchAreas = () => (
  <div className="space-y-5">
    {groups.map((group) => (
      <div key={group.path}>
        <h3>{group.content.title}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {group.content.blocks.map(
            (block) =>
              block.type === "h2" && (
                <li key={block.text}>
                  <Link
                    to={`${group.path}#${slug(block.text)}`}
                    className="inline-block rounded-full border border-primary px-4 py-1.5 text-left font-medium text-primary transition-colors hover:bg-primary hover:text-surface"
                  >
                    {block.text}
                  </Link>
                </li>
              ),
          )}
        </ul>
      </div>
    ))}
  </div>
);

export default ResearchAreas;
