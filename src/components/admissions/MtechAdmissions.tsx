import SmartLink from "@/components/common/SmartLink";
import { admissionLinks, mtechResearchAreas } from "@/data/admissions";
import Topic from "./Topic";

const MtechAdmissions = () => (
  <>
    <Topic title="M.Tech (3-year) program">
      <p>
        The 3-year program has the same number of credits as the 2-year program,
        but is more spread out so that students can focus more on research. It
        has two components: coursework (24+2 credits) and a thesis (24 credits).
      </p>
      <p>
        <strong>Coursework.</strong> The curriculum provides a well-rounded
        introduction to machine learning theory and practice, from fundamental
        theoretical courses to more advanced application-based ones. A course on
        English communication and industry lectures are also included.
      </p>
      <p>
        <strong>Thesis.</strong> Students work with supervisor(s) to contribute
        to high-quality research in AI. A supervisor is assigned at the time of
        joining.
      </p>
      <p>
        Students admitted to the regular 3-year program are responsible for
        providing research and teaching assistance to their supervisor. They may
        be paid a stipend similar to (or higher than) that of the 2-year M.Tech
        students.
      </p>
      <p>
        <SmartLink href="/programs?curriculum=mtech-ra-january#curriculum">
          Curriculum for January admission
        </SmartLink>
      </p>
    </Topic>

    <Topic title="Eligibility">
      <p>
        The applicant must have earned (or should be in the final year of) one
        of the following. Final-year applicants are assumed to complete the
        degree by the time of M.Tech admission.
      </p>
      <ul className="prose-list">
        <li>a full-time BTech/BE degree in any discipline</li>
        <li>a part-time BS (4-year) degree in Data Science</li>
        <li>a full-time MSc (Math/Stats/Applied Math) or equivalent degree</li>
      </ul>
      <p>There are three modes of admission to the 3-year RA program.</p>
      <dl className="space-y-4">
        <div>
          <dt className="font-semibold">Mode RA1</dt>
          <dd>
            A valid GATE score in CS/EC/EE/DA/MA, besides the degree
            requirement.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Mode RA2</dt>
          <dd>
            A full-time B.Tech/BE degree in any discipline, or a full-time MSc
            (Math/Stats/Applied Math) or equivalent degree, from any IIT with a
            CGPA of 8 and above. A valid GATE score is not mandatory. Applicants
            with only part-time degree(s) from IITs (e.g., BS in Data Science)
            are not eligible for this mode.
          </dd>
        </div>
        <div>
          <dt className="font-semibold">Mode RA3</dt>
          <dd>
            Six months of project experience in IITH, besides a full-time
            B.Tech/BE degree in any discipline, a full-time MSc
            (Math/Stats/Applied Math) or equivalent degree, or a part-time BS
            (4-year) Data Science degree. A valid GATE score is not mandatory.
          </dd>
        </div>
      </dl>
    </Topic>

    <Topic title="Selection process">
      <p>
        For all modes, a preliminary shortlisting is based on academic
        background and/or GATE score. Candidates who satisfy the shortlisting
        cutoff may need to appear for a written test and/or an interview. The
        department decides this based on the number of applications and other
        factors, and informs candidates at the appropriate time.
      </p>
      <p>
        The department reserves the right to set any cutoff for shortlisting and
        may select nobody if no appropriate candidates are found. Mere
        eligibility does not imply that a candidate will be shortlisted or
        called for the written test/interview.
      </p>
    </Topic>

    <Topic title="How to apply">
      <p>
        Applications are accepted only through IIT Hyderabad&rsquo;s centralized{" "}
        <SmartLink href={admissionLinks.mtechPortal}>
          postgraduate admissions portal
        </SmartLink>
        , which has the application format and the submission link.
      </p>
      <p>
        Questions:{" "}
        <a href={`mailto:${admissionLinks.mtechEmail}`} className="text-link">
          {admissionLinks.mtechEmail}
        </a>
      </p>
    </Topic>

    <Topic title="Research areas">
      <ul className="gap-8 sm:columns-2">
        {mtechResearchAreas.map((area) => (
          <li key={area} className="mb-1 break-inside-avoid">
            {area}
          </li>
        ))}
      </ul>
    </Topic>
  </>
);

export default MtechAdmissions;
