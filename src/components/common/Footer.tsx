import { Link } from "react-router-dom";
import {
  contact,
  DEPARTMENT,
  existingSiteLinks,
  navigation,
  socialLinks,
} from "@/data/site";
import SmartLink from "./SmartLink";

const linkClass =
  "inline-block py-1 text-on-primary underline-offset-4 hover:text-surface hover:underline";

const Footer = () => (
  <footer className="on-dark bg-primary-dark text-on-primary">
    <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr_1fr]">
      <div>
        <h2 className="font-serif text-xl font-bold text-surface">
          {DEPARTMENT}
        </h2>
        <address className="mt-4 not-italic">
          {contact.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <a href={contact.phoneHref} className={`${linkClass} mt-3`}>
            {contact.phone}
          </a>
          <br />
          <a href={`mailto:${contact.officeEmail}`} className={linkClass}>
            {contact.officeEmail}
          </a>
          <br />
          <a href={`mailto:${contact.headEmail}`} className={linkClass}>
            {contact.headEmail}
          </a>
        </address>
      </div>

      <nav aria-label="Footer">
        <h2 className="font-semibold text-surface">Department</h2>
        <ul className="mt-3">
          {navigation.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className={linkClass}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Existing website">
        <h2 className="font-semibold text-surface">On the existing website</h2>
        <ul className="mt-3 grid grid-cols-2 gap-x-6">
          {existingSiteLinks.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href} className={linkClass}>
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Social media">
        <h2 className="font-semibold text-surface">Follow us</h2>
        <ul className="mt-3">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href} className={linkClass}>
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <p className="container-page pb-8 text-sm">
      © {new Date().getFullYear()} {DEPARTMENT}, IIT Hyderabad
    </p>
  </footer>
);

export default Footer;
