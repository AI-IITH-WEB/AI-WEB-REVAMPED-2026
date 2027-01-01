import { useState } from "react";
import Portrait from "@/components/common/Portrait";
import SmartLink from "@/components/common/SmartLink";
import { faculty, facultyGroups } from "@/data/people";
import type { FacultyMember } from "@/types/content";

const FacultyCard = ({ member }: { member: FacultyMember }) => (
  <li id={member.id} className="person min-w-0 [overflow-wrap:anywhere]">
    <Portrait src={member.image} name={member.name} />
    <h4 className="mt-4 text-lg font-semibold leading-snug">
      {member.profileUrl ? (
        <SmartLink href={member.profileUrl}>{member.name}</SmartLink>
      ) : (
        member.name
      )}
    </h4>
    {member.role && <p className="text-muted">{member.role}</p>}
    {member.office && (
      <p className="text-sm text-muted">Office: {member.office}</p>
    )}
    <p className="mt-2 text-[0.9375rem]">
      <span className="sr-only">Research interests: </span>
      {member.researchInterests}
    </p>
  </li>
);

const FacultyDirectory = () => {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = faculty.filter((member) => {
    const text = `${member.name} ${member.researchInterests}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <>
      <div className="max-w-md">
        <label htmlFor="faculty-filter" className="font-semibold">
          Find faculty by name or research interest
        </label>
        <input
          id="faculty-filter"
          type="search"
          autoComplete="off"
          maxLength={100}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="field mt-2"
        />
        <p role="status" className="mt-2 text-sm text-muted">
          {matches.length > 0
            ? `Showing ${matches.length} of ${faculty.length} faculty members`
            : "No faculty match. Try a broader topic, such as “learning”."}
        </p>
      </div>

      {facultyGroups.map((group) => {
        const members = matches.filter((member) => member.group === group.id);
        if (members.length === 0) return null;
        return (
          <div key={group.id} className="mt-12">
            <h3 className="border-b border-line pb-2 font-serif text-2xl font-bold text-primary">
              {group.title}
            </h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
              {members.map((member) => (
                <FacultyCard key={member.id} member={member} />
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
};

export default FacultyDirectory;
