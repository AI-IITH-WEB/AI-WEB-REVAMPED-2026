import SmartLink from "@/components/common/SmartLink";
import { committees, responsibilities } from "@/data/committees";

const CommitteeDirectory = () => (
  <>
    <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
      {committees.map((committee) => (
        <div key={committee.name}>
          <h3 className="font-serif text-xl font-bold leading-snug text-primary">
            {committee.name}
          </h3>
          {committee.convener && (
            <p className="mt-2">
              <span className="font-semibold">Convener:</span>{" "}
              {committee.convener}
            </p>
          )}
          <ul className="mt-2 space-y-1">
            {committee.members.map((member) => (
              <li key={member.name}>
                {member.href ? (
                  <SmartLink href={member.href}>{member.name}</SmartLink>
                ) : (
                  member.name
                )}
                {member.detail && (
                  <span className="block text-muted">{member.detail}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-3">
      {responsibilities.map((group) => (
        <div key={group.title}>
          <h3 className="border-b-2 border-primary pb-2 font-semibold text-primary">
            {group.title}
          </h3>
          <dl className="divide-y divide-line">
            {group.roles.map((role) => (
              <div key={role.name} className="grid grid-cols-2 gap-4 py-2.5">
                <dt className="text-muted">{role.name}</dt>
                <dd>
                  {role.members.map((member) => (
                    <span key={member.name} className="block">
                      {member.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </>
);

export default CommitteeDirectory;
