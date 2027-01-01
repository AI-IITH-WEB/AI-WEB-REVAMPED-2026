import PageHeader from "@/components/common/PageHeader";
import Section from "@/components/common/Section";
import SmartLink from "@/components/common/SmartLink";
import CourseContents from "@/components/program/CourseContents";
import CurriculumBrowser from "@/components/program/CurriculumBrowser";
import TimetableBrowser from "@/components/program/TimetableBrowser";
import { courseAreas, programmes, programResources } from "@/data/programs";
import { TIMETABLE_TERM } from "@/data/timetable";
import { usePageMeta } from "@/hooks/usePageMeta";

const ProgramsPage = () => {
  usePageMeta(
    "Programs",
    "B.Tech, M.Tech and PhD programs in Artificial Intelligence at IIT Hyderabad, with semester-wise curricula, course contents and the weekly timetable.",
    "/programs",
  );

  return (
    <>
      <PageHeader title="Programs" path="/programs">
        <p>
          The department offers a B.Tech, two M.Tech tracks and a PhD in
          Artificial Intelligence.
        </p>
      </PageHeader>

      <Section id="programs-offered" title="Programs offered">
        <div className="divide-y divide-line border-y border-line">
          {programmes.map((programme) => (
            <article
              key={programme.id}
              id={programme.id}
              className="grid gap-4 py-8 md:grid-cols-[2fr_3fr] md:gap-10"
            >
              <div>
                <h3 className="font-serif text-2xl font-bold leading-snug text-primary">
                  {programme.name}
                </h3>
                <p className="mt-1 text-muted">{programme.duration}</p>
              </div>
              <div>
                <ul className="prose-list">
                  {programme.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  <SmartLink
                    href={`/programs?curriculum=${programme.curriculumId}#curriculum`}
                  >
                    View curriculum
                    <span className="sr-only"> for {programme.name}</span>
                  </SmartLink>
                  {programme.admissionsAnchor && (
                    <SmartLink
                      href={`/admissions#${programme.admissionsAnchor}`}
                    >
                      Admissions
                      <span className="sr-only"> for {programme.name}</span>
                    </SmartLink>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="curriculum"
        title="Curriculum"
        intro={<p>Semester-wise courses and credits for every program.</p>}
      >
        <CurriculumBrowser />
      </Section>

      <Section
        id="timetable"
        title={`Timetable, ${TIMETABLE_TERM}`}
        intro={<p>Weekly class times, rooms and course coordinators.</p>}
        tinted
      >
        <TimetableBrowser />
      </Section>

      <Section
        id="course-contents"
        title="Course contents"
        intro={
          <p>Topics and suggested references. Select a course to open it.</p>
        }
      >
        <CourseContents />
      </Section>

      <Section id="course-areas" title="Course areas" tinted>
        <div className="gap-10 sm:columns-2 lg:columns-3">
          {courseAreas.map((area) => (
            <div key={area.title} className="mb-8 break-inside-avoid">
              <h3 className="font-semibold text-primary">{area.title}</h3>
              <ul className="mt-2 space-y-1">
                {area.courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="resources" title="Resources">
        <ul className="space-y-3">
          {programResources.map((resource) => (
            <li key={resource.href}>
              <SmartLink href={resource.href}>{resource.label}</SmartLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

export default ProgramsPage;
