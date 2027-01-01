import SmartLink from "@/components/common/SmartLink";
import { admissionLinks } from "@/data/admissions";
import Topic from "./Topic";

const VisvesvarayaScheme = () => (
  <>
    <Topic title="Status">
      <p>
        Selection for PhD admissions under the Visvesvaraya scheme has been
        completed, and all selected candidates have been notified. The details
        below are for the 2025-26 round (application deadline 6 June 2025) and
        are kept for reference.
      </p>
      <p>
        <SmartLink href={admissionLinks.visvesvarayaBrochure}>
          Scheme brochure (PDF)
        </SmartLink>
      </p>
    </Topic>

    <Topic title="Areas">
      <p>
        Machine Learning, Deep Learning, Computer Vision, Robotics, NLP, Ethics
        and Explainability in AI, Autonomous Navigation, Systems for AI, and
        applications in Manufacturing, Sustainability, Social Media,
        Astrophysics or Communications. Students are encouraged to collaborate
        primarily with the department&rsquo;s core faculty.
      </p>
    </Topic>

    <Topic title="Eligibility">
      <p>Candidates must satisfy any one of the following criteria.</p>
      <ol className="list-decimal space-y-2 pl-5 marker:text-accent">
        <li>
          B.Tech/B.E/B.S./M.Sc/MCA in DA/CSE/EE/IT/ECE/MATH/Math &amp; Computing
          with a first class or a minimum of 6.5 CGPA (or equivalent
          percentage), and a valid GATE DA/CSE/EE/IT/ECE/MATH score.
        </li>
        <li>
          B.Tech/B.E/B.S./M.Sc./MCA degree in any discipline and an
          M.Tech/M.E/M.S. degree in DA/CSE/IT/ECE/EE or equivalent with a
          minimum of 6 CGPA (or equivalent percentage).
        </li>
        <li>
          B.Tech. in DA/CSE/IT/EE/ECE from IITs or CFTIs (Centrally Funded
          Technical Institutes) with a minimum of 8 CGPA (or equivalent
          percentage), without a valid GATE score.
        </li>
      </ol>
      <p>
        The department may set higher shortlisting criteria. Satisfying the
        minimum criteria does not guarantee an interview, and attending an
        interview does not guarantee admission.
      </p>
    </Topic>

    <Topic title="Fellowship">
      <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr]">
        <dt className="font-semibold">1st and 2nd year</dt>
        <dd>Rs. 38,750</dd>
        <dt className="font-semibold">3rd to 5th year</dt>
        <dd>Rs. 43,750</dd>
        <dt className="font-semibold">Rent reimbursement</dt>
        <dd>As per funding agency norms</dd>
        <dt className="font-semibold">Research contingency</dt>
        <dd>Rs. 1,20,000 per year</dd>
      </dl>
      <p>
        Other terms and conditions are as per the Visvesvaraya PhD Scheme Phase
        II, Round II, funded by MeitY.
      </p>
    </Topic>

    <Topic title="Selection Process">
      <p>
        Shortlisted candidates are informed by email and interviewed online,
        possibly over multiple rounds. Applications are screened once every two
        weeks. Only selected candidates are informed by email.
      </p>
      <p>
        Questions:{" "}
        <a href={`mailto:${admissionLinks.phdEmail}`} className="text-link">
          {admissionLinks.phdEmail}
        </a>
      </p>
    </Topic>
  </>
);

export default VisvesvarayaScheme;
