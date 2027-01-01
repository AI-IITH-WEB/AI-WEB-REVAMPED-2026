import MtechAdmissions from "@/components/admissions/MtechAdmissions";
import NoticeList from "@/components/admissions/NoticeList";
import PhdAdmissions from "@/components/admissions/PhdAdmissions";
import VisvesvarayaScheme from "@/components/admissions/VisvesvarayaScheme";
import Section from "@/components/common/Section";
import { admissionNotices, mtechCycle, phdCycle } from "@/data/admissions";
import PageTemplate from "@/components/layout/PageTemplate";
import { usePageMeta } from "@/hooks/usePageMeta";

const AdmissionsPage = () => {
  usePageMeta(
    "Admissions",
    "M.Tech and PhD admissions at the Department of Artificial Intelligence, IIT Hyderabad: notices, eligibility, selection process and how to apply.",
    "/admissions",
  );
  const phdClosed = new Date() > new Date(phdCycle.deadline);

  return (
    <PageTemplate
      title="Admissions"
      intro={
        <p>
          Eligibility, selection and application details for the M.Tech and PhD
          programs.
        </p>
      }
    >
      <Section id="notices" title="Notices">
        <NoticeList notices={admissionNotices} />
      </Section>

      <Section
        id="mtech"
        title={`M.Tech Admissions, ${mtechCycle.session}`}
        intro={
          <p>
            The 3-year M.Tech (RA) is the program offered in this admission
            cycle.
          </p>
        }
      >
        <MtechAdmissions />
      </Section>

      <Section
        id="phd"
        title={`PhD Admissions, ${phdCycle.session}`}
        intro={
          <p>
            {phdClosed
              ? `Applications for this cycle closed on ${phdCycle.deadlineLabel}.`
              : `Application deadline: ${phdCycle.deadlineLabel}.`}
          </p>
        }
      >
        <PhdAdmissions />
      </Section>

      <Section id="visvesvaraya" title="Visvesvaraya PhD Scheme">
        <VisvesvarayaScheme />
      </Section>
    </PageTemplate>
  );
};

export default AdmissionsPage;
