import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export let lenisInstance: Lenis | null = null;

const NAV_ITEMS = [
  { index: "01", label: "CAPABILITIES", href: "#about" },
  { index: "02", label: "STACK", href: "#techstack" },
  { index: "03", label: "WORK", href: "#work" },
  { index: "04", label: "CONTACT", href: "#contact" },
];

const Navbar = () => {
  const [isLightSection, setIsLightSection] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisInstance = lenis;
    lenis.stop();

    const activeLight = new Set<Element>();
    const lightTriggers: ScrollTrigger[] = [];
    const lightSections = document.querySelectorAll<HTMLElement>(
      ".about-section, .contact-section"
    );

    const syncLightState = () => {
      const overLight = activeLight.size > 0;
      setIsLightSection((prev) => (prev === overLight ? prev : overLight));
    };

    lightSections.forEach((section) => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top 36px",
        end: "bottom 36px",
        invalidateOnRefresh: true,
        onToggle: (self) => {
          if (self.isActive) {
            activeLight.add(section);
          } else {
            activeLight.delete(section);
          }
          syncLightState();
        },
      });
      if (trigger.isActive) activeLight.add(section);
      lightTriggers.push(trigger);
    });
    syncLightState();

    const onScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      lightTriggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleTopClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    lenisInstance?.scrollTo(0);
  };

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    if (lenisInstance) {
      lenisInstance.start();
      lenisInstance.scrollTo(href, { offset: 0 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`header ${isLightSection && !menuOpen ? "header-light" : ""}`}>
        <div className="header-inner">
          <a
            href="#hero"
            onClick={handleTopClick}
            className="navbar-title"
            data-cursor="disable"
          >
            ABI BINU
          </a>

          <nav aria-label="Primary Navigation" className="navbar-desktop-nav">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLinkClick(e, item.href)}
                  >
                    <HoverLinks text={item.label} />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="navbar-resume-pill"
                  data-cursor="disable"
                >
                  RESUME ↗
                </a>
              </li>
            </ul>
          </nav>

          <div className="navbar-mobile-actions">
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-resume-pill"
              data-cursor="disable"
            >
              RESUME ↗
            </a>
            <button
              type="button"
              className="navbar-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              data-cursor="disable"
            >
              {menuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation" className="mobile-drawer-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              onClick={(e) => handleSectionLinkClick(e, item.href)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mono-label mobile-drawer-index">
                {item.index}
              </span>
              <span className="mobile-drawer-label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer-resume"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            OPEN RESUME ↗
          </a>
          <span className="mono-label mobile-drawer-meta">
            ABIBINUOFFICIAL@GMAIL.COM · KERALAM, INDIA
          </span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
