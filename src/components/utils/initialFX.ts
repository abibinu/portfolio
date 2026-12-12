import gsap from "gsap";
import { lenisInstance } from "../Navbar";

export function initialFX() {
  document.documentElement.style.overflowY = "auto";
  document.body.style.overflowY = "visible";
  lenisInstance?.start();

  gsap.fromTo(
    ".hero-eyebrow, .hero-meta-bottom",
    { opacity: 0, y: 14 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.12,
      force3D: true,
    }
  );

  gsap.fromTo(
    ".hero-display-line, .hero-kinetic-stack",
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      duration: 0.95,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.16,
      force3D: true,
    }
  );

  gsap.fromTo(
    ".header",
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.75,
      ease: "power2.out",
      delay: 0.08,
    }
  );
}
