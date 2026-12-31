import SmartLink from "@/components/common/SmartLink";
import type { AdmissionNotice } from "@/types/content";

const formatDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const NoticeList = ({ notices }: { notices: AdmissionNotice[] }) => {
  const sorted = [...notices].sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) {
    return <p>There are no admission notices at the moment.</p>;
  }

  return (
    <ol className="divide-y divide-line border-y border-line">
      {sorted.map((notice) => (
        <li
          key={notice.id}
          className="grid gap-2 py-5 md:grid-cols-[10rem_1fr] md:gap-8"
        >
          <p>
            <time dateTime={notice.date} className="font-semibold">
              {formatDate.format(new Date(notice.date))}
            </time>
            <span className="ml-3 text-muted md:ml-0 md:block">
              {notice.category}
            </span>
          </p>
          <div className="max-w-prose">
            <p>{notice.text}</p>
            {notice.links?.map((link) => (
              <p key={link.href} className="mt-2">
                <SmartLink href={link.href}>{link.label}</SmartLink>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
};

export default NoticeList;
