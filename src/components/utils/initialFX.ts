import gsap from "gsap";
import { lenisInstance } from "../Navbar";

export function initialFX() {
  document.documentElement.style.overflowY = "auto";
  document.body.style.overflowY = "visible";
  lenisInstance?.start();
  document.getElementsByTagName("main")[0]?.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#000000",
    duration: 0.4,
  });

  gsap.fromTo(
    ".hero-eyebrow, .hero-meta-bottom",
    { opacity: 0, y: 14 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.15,
    }
  );

  gsap.fromTo(
    ".hero-display-line, .hero-right .hero-role-mask",
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.2,
    }
  );

  gsap.fromTo(
    ".header",
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.1,
    }
  );
}
