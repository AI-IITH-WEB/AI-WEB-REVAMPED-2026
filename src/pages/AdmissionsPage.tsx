import MtechAdmissions from "@/components/admissions/MtechAdmissions";
import NoticeList from "@/components/admissions/NoticeList";
import PhdAdmissions from "@/components/admissions/PhdAdmissions";
import VisvesvarayaScheme from "@/components/admissions/VisvesvarayaScheme";
import PageHeader from "@/components/common/PageHeader";
import Section from "@/components/common/Section";
import { admissionNotices, mtechCycle, phdCycle } from "@/data/admissions";
import { usePageMeta } from "@/hooks/usePageMeta";

const AdmissionsPage = () => {
  usePageMeta(
    "Admissions",
    "M.Tech and PhD admissions at the Department of Artificial Intelligence, IIT Hyderabad: notices, eligibility, selection process and how to apply.",
    "/admissions",
  );
  const phdClosed = new Date() > new Date(phdCycle.deadline);

  return (
    <>
      <PageHeader title="Admissions" path="/admissions">
        <p>
          Eligibility, selection and application details for the M.Tech and PhD
          programs.
        </p>
      </PageHeader>

      <Section id="notices" title="Notices">
        <NoticeList notices={admissionNotices} />
      </Section>

      <Section
        id="mtech"
        title={`M.Tech admissions, ${mtechCycle.session}`}
        intro={
          <p>
            The 3-year M.Tech (RA) is the program offered in this admission
            cycle.
          </p>
        }
        tinted
      >
        <MtechAdmissions />
      </Section>

      <Section
        id="phd"
        title={`PhD admissions, ${phdCycle.session}`}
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

      <Section id="visvesvaraya" title="Visvesvaraya PhD Scheme" tinted>
        <VisvesvarayaScheme />
      </Section>
    </>
  );
};

export default AdmissionsPage;
