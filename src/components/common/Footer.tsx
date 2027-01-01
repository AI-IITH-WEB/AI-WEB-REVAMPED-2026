import { Link } from "react-router-dom";
import { departmentPages } from "@/data/departmentPages";
import { contact, DEPARTMENT, navigation, socialLinks } from "@/data/site";
import SmartLink from "./SmartLink";

const linkClass =
  "inline-block py-1 text-on-primary underline-offset-4 hover:text-surface hover:underline";

const Footer = () => (
  <footer className="on-dark bg-primary-dark text-on-primary">
    <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr_1fr]">
      <div>
        <p className="font-semibold text-surface">{DEPARTMENT}</p>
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
        <p className="font-semibold text-surface">Department</p>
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

      <nav aria-label="More from the department">
        <p className="font-semibold text-surface">More from the Department</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6">
          <li>
            <Link to="/news/archive" className={linkClass}>
              News
            </Link>
          </li>
          {departmentPages.map((page) => (
            <li key={page.path}>
              <Link to={page.path} className={linkClass}>
                {page.content.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Social media">
        <p className="font-semibold text-surface">Follow Us</p>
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
