import PageHeader from "@/components/common/PageHeader";
import Portrait from "@/components/common/Portrait";
import Section from "@/components/common/Section";
import SmartLink from "@/components/common/SmartLink";
import FacultyDirectory from "@/components/people/FacultyDirectory";
import { staff } from "@/data/people";
import { SITE_ORIGIN } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const PeoplePage = () => {
  usePageMeta(
    "People",
    "Faculty and staff of the Department of Artificial Intelligence, IIT Hyderabad, with research interests and profile links.",
    "/people",
  );

  return (
    <>
      <PageHeader title="People" path="/people">
        <p>
          Core, affiliated and adjunct faculty, and the staff who support the
          department.
        </p>
      </PageHeader>

      <Section id="faculty" title="Faculty">
        <FacultyDirectory />
      </Section>

      <Section id="staff" title="Department staff" tinted>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
          {staff.map((member) => {
            const [mailbox, domain] = member.email.split("@");
            return (
              <li
                key={member.id}
                id={member.id}
                className="person min-w-0 [overflow-wrap:anywhere]"
              >
                <Portrait src={member.image} name={member.name} />
                <h3 className="mt-4 text-lg font-semibold leading-snug">
                  {member.name}
                </h3>
                <p className="text-muted">{member.role}</p>
                <a
                  href={`mailto:${member.email}`}
                  className="text-link mt-1 inline-block text-[0.9375rem]"
                >
                  {mailbox}
                  <wbr />@{domain}
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="students" title="Students">
        <p className="max-w-prose">
          Current and graduated PhD, M.Tech and B.Tech students are listed on
          the{" "}
          <SmartLink href={`${SITE_ORIGIN}/student-details/index.html`}>
            student details page
          </SmartLink>{" "}
          of the existing website.
        </p>
      </Section>

      <Section id="prospective-faculty" title="Prospective faculty" tinted>
        <div className="max-w-prose space-y-5">
          <p>
            The department looks for candidates with a PhD in the area of AI and
            its applications, a strong academic background in any area of
            science and engineering, and an outstanding publication record.
          </p>
          <p>
            See{" "}
            <SmartLink
              href={`${SITE_ORIGIN}/information-for-prospective-faculty/index.html`}
            >
              information for prospective faculty
            </SmartLink>{" "}
            for the current cycle, requirements and selection process, or write
            to the faculty search committee at{" "}
            <a href="mailto:facsearch@ai.iith.ac.in" className="text-link">
              facsearch@ai.iith.ac.in
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
};

export default PeoplePage;
