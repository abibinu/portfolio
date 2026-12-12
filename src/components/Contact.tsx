import { MdArrowOutward } from "react-icons/md";
import { lenisInstance } from "./Navbar";
import "./styles/Contact.css";

interface ContactLink {
  index: string;
  label: string;
  meta: string;
  href: string;
  external?: boolean;
}

const CONTACT_LINKS: ContactLink[] = [
  {
    index: "01",
    label: "Resume",
    meta: "ABI BINU · PDF",
    href: `${import.meta.env.BASE_URL}resume.pdf`,
    external: true,
  },
  {
    index: "02",
    label: "Email",
    meta: "ABIBINUOFFICIAL@GMAIL.COM",
    href: "mailto:abibinuofficial@gmail.com",
  },
  {
    index: "03",
    label: "GitHub",
    meta: "GITHUB.COM/ABIBINU",
    href: "https://github.com/abibinu",
    external: true,
  },
  {
    index: "04",
    label: "LinkedIn",
    meta: "IN/ABI-BINU-821560340",
    href: "https://www.linkedin.com/in/abi-binu-821560340/",
    external: true,
  },
];

const Contact = () => {
  const handleBackToTop = () => {
    lenisInstance?.scrollTo(0);
  };

  return (
    <div id="contact">
      <section className="contact-section">
        <div className="section-container contact-inner">
          <div className="contact-top">
            <span className="mono-label contact-kicker">
              04 // KERALAM, INDIA · +91 85906 57748
            </span>
            <h2 className="contact-heading">
              LET&apos;S GET
              <br />
              IN TOUCH
            </h2>
            <p className="contact-lead">
              Open to Software Developer, Backend Engineer, and Full-Stack
              (.NET &amp; React) roles and collaborative engineering builds.
            </p>
          </div>

          <div className="contact-links-grid">
            {CONTACT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="contact-link-row"
                data-cursor="disable"
              >
                <span className="mono-label contact-link-index">
                  {item.index}
                </span>
                <span className="contact-link-label">{item.label}</span>
                <span className="mono-label contact-link-meta">{item.meta}</span>
                <span className="contact-link-arrow" aria-hidden="true">
                  <MdArrowOutward />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <div className="footer-graphic-lockup" aria-label="Footer Wordmark">
            <span className="footer-wordmark">ABI BINU</span>
          </div>

          <div className="footer-bottom-bar">
            <div className="footer-meta-group">
              <span className="mono-label footer-meta">SOFTWARE DEVELOPER</span>
              <span className="mono-label footer-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="mono-label footer-meta">KERALAM, INDIA</span>
              <span className="mono-label footer-meta-sep" aria-hidden="true">
                ·
              </span>
              <a
                href="tel:+918590657748"
                className="mono-label footer-meta footer-phone"
                data-cursor="disable"
              >
                +91 85906 57748
              </a>
            </div>
            <div className="footer-actions-group">
              <span className="mono-label footer-meta">© 2026 ABI BINU</span>
              <button
                type="button"
                onClick={handleBackToTop}
                className="footer-top-btn"
                data-cursor="disable"
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
