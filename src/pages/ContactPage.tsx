import PageHeader from "@/components/common/PageHeader";
import Section from "@/components/common/Section";
import CampusMap from "@/components/contact/CampusMap";
import CommitteeDirectory from "@/components/contact/CommitteeDirectory";
import { siteMaintainers } from "@/data/committees";
import { contact } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";

const ContactPage = () => {
  usePageMeta(
    "Contact Info",
    "Phone, email, address and committees of the Department of Artificial Intelligence, IIT Hyderabad, Kandi, Sangareddy, Telangana 502285.",
    "/contact",
  );

  return (
    <>
      <PageHeader title="Contact Info" path="/contact">
        <p>
          Reach the department office, find us on campus, or look up who handles
          what.
        </p>
      </PageHeader>

      <Section id="contact-details" title="Contact details">
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-semibold text-primary">Phone</dt>
            <dd className="mt-2">
              <a href={contact.phoneHref} className="text-link">
                {contact.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-primary">Department office</dt>
            <dd className="mt-2">
              <a href={`mailto:${contact.officeEmail}`} className="text-link">
                {contact.officeEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-primary">
              Head of the Department
            </dt>
            <dd className="mt-2">
              <a href={`mailto:${contact.headEmail}`} className="text-link">
                {contact.headEmail}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-primary">Address</dt>
            <dd className="mt-2">
              <address className="not-italic">
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </dd>
          </div>
        </dl>
      </Section>

      <Section id="location" title="Location" tinted>
        <CampusMap />
      </Section>

      <Section id="committees" title="Committees and responsibilities">
        <CommitteeDirectory />
      </Section>

      <Section id="site-maintainers" title="Site maintainers" tinted>
        <ul className="grid gap-6 sm:grid-cols-3">
          {siteMaintainers.map((maintainer) => (
            <li key={maintainer.email}>
              <p className="font-semibold">{maintainer.name}</p>
              <a
                href={`mailto:${maintainer.email}`}
                className="text-link break-words"
              >
                {maintainer.email}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

export default ContactPage;
