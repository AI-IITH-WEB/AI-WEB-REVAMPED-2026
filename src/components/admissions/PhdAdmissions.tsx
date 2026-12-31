import SmartLink from "@/components/common/SmartLink";
import { admissionLinks } from "@/data/admissions";
import Topic from "./Topic";

const PhdAdmissions = () => (
  <>
    <Topic title="Direct PhD eligibility">
      <p>
        For candidates who hold a BE/BTech/4-Year BS/MCA/MSc in one of the
        CS/EE/EC/AI/DS branches and have no Master&rsquo;s degree:
      </p>
      <ul className="prose-list">
        <li>
          Candidates from one of the CFIs must have a CGPA of 8.0 and above. A
          valid GATE score is not mandatory. See the lists of{" "}
          <SmartLink href={admissionLinks.cfiTechnical}>
            technical institutes
          </SmartLink>{" "}
          and{" "}
          <SmartLink href={admissionLinks.cfiCentral}>
            central universities
          </SmartLink>
          .
        </li>
        <li>Candidates who are not from a CFI must have a valid GATE score.</li>
      </ul>
    </Topic>

    <Topic title="Regular PhD eligibility">
      <p>
        Candidates who do not qualify for the Special Ph.D. program are invited
        to apply under the Regular Ph.D. program, with one of the following:
      </p>
      <ul className="prose-list">
        <li>
          An MTech/ME/MS (By Research)/MS degree in CS/EC/EE/AI/DS branches or
          related areas in Artificial Intelligence, secured with first class.
          The degree must already be earned, or the candidate should be in the
          final year and is assumed to complete it by the time of admission.
        </li>
        <li>
          An MSc/MCA/equivalent PG degree, along with an EMDS (
          <SmartLink href={admissionLinks.emds}>
            MTech in Data Science
          </SmartLink>
          ) degree from IIT Hyderabad.
        </li>
      </ul>
    </Topic>

    <Topic title="External PhD eligibility">
      <p>
        For candidates who are employed full time, with one of the following:
      </p>
      <ul className="prose-list">
        <li>
          An MTech/ME/MS (By Research)/MS degree in CS/EC/EE/AI/DS branches or
          related areas in Artificial Intelligence, with first class.
        </li>
        <li>
          A BE/BTech/4-Year BS/MCA/MSc in one of the CS/EE/EC/AI/DS branches,
          with first class and a valid GATE score. Without a valid GATE score,
          at least 2 years of relevant work experience are needed.
        </li>
      </ul>
      <p>
        In each case, employment is mandatory at the time of applying and of
        admission, and a no-objection certificate (NOC) from the employer must
        be produced with the application.
      </p>
    </Topic>

    <Topic title="Selection process">
      <p>
        The department shortlists applications based on academic background, and
        may use additional criteria on top of the eligibility criteria.
        Shortlisted candidates will need to appear for a written test and/or an
        interview. The department reserves the right to set any cut-off criteria
        and to not select any candidate if none meets all criteria.
      </p>
    </Topic>

    <Topic title="How to apply">
      <p>
        Applications for all PhD programs are submitted through the centralized{" "}
        <SmartLink href={admissionLinks.phdPortal}>
          IITH PhD admissions portal
        </SmartLink>
        .
      </p>
      <p>
        Questions:{" "}
        <a href={`mailto:${admissionLinks.phdEmail}`} className="text-link">
          {admissionLinks.phdEmail}
        </a>
      </p>
    </Topic>

    <Topic title="General notes">
      <ul className="prose-list">
        <li>
          Candidates from other branches who have completed relevant coursework
          on AI related subjects (clearly demonstrated through transcripts) may
          be considered on a subjective basis, solely at the discretion of the
          department, subject to meeting all other eligibility criteria.
        </li>
        <li>
          First class means 60% or a CGPA of 6.0, with 10% relaxation for OBC
          candidates and 15% relaxation for SC/ST candidates. This relaxation is
          not applicable for External Ph.D.
        </li>
        <li>
          If your institute provides a percentage instead of CGPA, produce
          document(s) from the institute clearly stating a valid conversion
          formula; it will be used for the preliminary shortlisting. If no
          formula is provided, the default is percentage / 10 = CGPA (for
          example, 80% = 8 CGPA).
        </li>
      </ul>
    </Topic>
  </>
);

export default PhdAdmissions;
