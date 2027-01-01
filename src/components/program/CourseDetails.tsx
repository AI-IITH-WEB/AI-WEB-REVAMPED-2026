import { ChevronIcon } from "@/components/common/Icons";
import SmartLink from "@/components/common/SmartLink";
import { courseAnchor } from "@/data/courseContents";
import type { CourseContent } from "@/types/content";
import { isExternal } from "@/utils/links";

/** Semicolons outside brackets separate topics. */
const splitTopics = (text: string) =>
  text
    .replace(/\.$/, "")
    .split(/;\s+(?![^()]*\))/)
    .map((topic) => topic.replace(/^and\s/, ""));

const Topics = ({ text }: { text: string }) => {
  const topics = splitTopics(text);
  if (topics.length < 4) return <p>{text}</p>;
  return (
    <ul className="prose-list">
      {topics.map((topic) => (
        <li key={topic} className="first-letter:uppercase">
          {topic}
        </li>
      ))}
    </ul>
  );
};

/** Every second part of "Author. *Title.* Publisher" is a title. */
const Reference = ({ text }: { text: string }) =>
  isExternal(text) ? (
    <SmartLink href={text}>{text}</SmartLink>
  ) : (
    text
      .split("*")
      .map((part, index) =>
        index % 2 === 1 ? <cite key={index}>{part}</cite> : part,
      )
  );

interface CourseDetailsProps {
  course: CourseContent;
  /** Changing this to true opens the course. Visitors can still toggle it. */
  open: boolean;
}

const CourseDetails = ({ course, open }: CourseDetailsProps) => (
  <details
    id={courseAnchor(course)}
    open={open}
    className="group border-b border-line"
  >
    <summary className="flex cursor-pointer list-none items-start gap-4 py-4 hover:text-accent [&::-webkit-details-marker]:hidden">
      <span className="grid min-w-0 flex-1 gap-x-6 gap-y-0.5 sm:grid-cols-[5rem_minmax(0,1fr)] lg:grid-cols-[5rem_minmax(0,1fr)_18rem]">
        <span className="tabular-nums text-muted">{course.code}</span>
        <h4 className="text-lg font-semibold leading-snug">{course.name}</h4>
        <span className="text-[0.9375rem] text-muted sm:col-start-2 lg:col-start-3">
          {course.audience}
        </span>
      </span>
      <span className="mt-1.5 text-primary transition-transform group-open:rotate-180">
        <ChevronIcon />
      </span>
    </summary>

    <div className="grid gap-x-12 gap-y-8 pb-10 pt-2 [overflow-wrap:anywhere] sm:pl-[6.5rem] lg:grid-cols-[3fr_2fr]">
      <div className="space-y-5">
        <h5 className="font-semibold text-primary">Course contents</h5>
        {course.contents.map((part) => (
          <div key={part.text}>
            {part.title && <p className="mb-1 font-semibold">{part.title}</p>}
            <Topics text={part.text} />
          </div>
        ))}
      </div>
      {course.references && (
        <div className="space-y-5">
          <h5 className="font-semibold text-primary">Suggested references</h5>
          {course.references.map((group) => (
            <div key={group.items[0]}>
              {group.title && (
                <p className="mb-2 text-sm text-muted">{group.title}</p>
              )}
              <ol className="list-decimal space-y-2 pl-5 text-[0.9375rem] marker:text-muted">
                {group.items.map((item) => (
                  <li key={item}>
                    <Reference text={item} />
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </div>
  </details>
);

export default CourseDetails;
