import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export let lenisInstance: Lenis | null = null;

const Navbar = () => {
  const [isLightSection, setIsLightSection] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisInstance = lenis;
    lenis.stop();

    const updateNavbarTheme = () => {
      const probeY = 36;
      const lightSections = document.querySelectorAll<HTMLElement>(
        ".about-section, .contact-section"
      );
      let overLight = false;
      lightSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          overLight = true;
        }
      });
      setIsLightSection((prev) => (prev === overLight ? prev : overLight));
    };

    const onScroll = () => {
      ScrollTrigger.update();
      updateNavbarTheme();
    };

    lenis.on("scroll", onScroll);
    window.addEventListener("scroll", updateNavbarTheme, { passive: true });
    updateNavbarTheme();

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      ScrollTrigger.refresh();
      updateNavbarTheme();
    };
    window.addEventListener("resize", handleResize);

    const links = document.querySelectorAll(".header ul a[data-href]");
    const onLinkClick = (e: Event) => {
      e.preventDefault();
      const target = e.currentTarget as HTMLAnchorElement;
      const section = target.getAttribute("data-href");
      if (section) {
        lenis.scrollTo(section, { offset: 0 });
      }
    };
    links.forEach((elem) => elem.addEventListener("click", onLinkClick));

    return () => {
      links.forEach((elem) => elem.removeEventListener("click", onLinkClick));
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", updateNavbarTheme);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  const handleTopClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    lenisInstance?.scrollTo(0);
  };

  return (
    <header className={`header ${isLightSection ? "header-light" : ""}`}>
      <div className="header-inner">
        <a
          href="#hero"
          onClick={handleTopClick}
          className="navbar-title"
          data-cursor="disable"
        >
          ABI BINU
        </a>
        <nav aria-label="Primary Navigation">
          <ul>
            <li>
              <a data-href="#about" href="#about">
                <HoverLinks text="CAPABILITIES" />
              </a>
            </li>
            <li>
              <a data-href="#work" href="#work">
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li className="nav-stack-item">
              <a data-href="#techstack" href="#techstack">
                <HoverLinks text="STACK" />
              </a>
            </li>
            <li>
              <a data-href="#contact" href="#contact">
                <HoverLinks text="CONTACT" />
              </a>
            </li>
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
      </div>
    </header>
  );
};

export default Navbar;
