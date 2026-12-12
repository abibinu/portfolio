import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLoading } from "../context/LoadingProvider";
import HeroSculpture from "./HeroSculpture";
import TechText from "./TechText";
import "./styles/Landing.css";

const ROLES = [
  "Full Stack\nDeveloper",
  "Backend\nEngineer",
  ".NET &\nReact Dev",
] as const;

const KineticRoleLines = ({
  role,
  wordRef,
  className,
}: {
  role: string;
  wordRef: (el: HTMLSpanElement | null) => void;
  className: string;
}) => {
  const lines = role.split("\n");
  return (
    <span ref={wordRef} className={className} aria-hidden="true">
      {lines.map((line, lineIdx) => (
        <span key={`${role}-line-${lineIdx}`} className="kinetic-role-line">
          {Array.from(line).map((char, charIdx) => (
            <span
              key={`${role}-${lineIdx}-${charIdx}`}
              className="kinetic-char-mask"
            >
              <span className="kinetic-char">{char}</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

const Landing = () => {
  const { isLoading } = useLoading();
  const frontRoleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const backRoleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (isLoading) return;

    const frontEls = frontRoleRefs.current;
    const backEls = backRoleRefs.current;
    if (
      frontEls.length < ROLES.length ||
      backEls.length < ROLES.length ||
      frontEls.some((el) => !el) ||
      backEls.some((el) => !el)
    ) {
      return;
    }

    const getChars = (el: HTMLSpanElement | null) =>
      el ? Array.from(el.querySelectorAll<HTMLElement>(".kinetic-char")) : [];

    // Initial state: role 0 visible on both depth planes, others parked below mask
    ROLES.forEach((_, idx) => {
      const y = idx === 0 ? 0 : 120;
      gsap.set(getChars(frontEls[idx]), { yPercent: y });
      gsap.set(getChars(backEls[idx]), { yPercent: y });
    });

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let currentIndex = 0;
    let activeTl: gsap.core.Timeline | null = null;

    const runSwap = () => {
      if (document.visibilityState !== "visible") return;

      const nextIndex = (currentIndex + 1) % ROLES.length;

      const outFrontChars = getChars(frontEls[currentIndex]);
      const inFrontChars = getChars(frontEls[nextIndex]);
      const outBackChars = getChars(backEls[currentIndex]);
      const inBackChars = getChars(backEls[nextIndex]);

      activeTl?.kill();
      activeTl = gsap.timeline({
        onComplete: () => {
          gsap.set(outFrontChars, { yPercent: 120 });
          gsap.set(outBackChars, { yPercent: 120 });
          currentIndex = nextIndex;
        },
      });

      // Staggered per-character vertical wipe with layered Z-depth trail
      activeTl
        .fromTo(
          outFrontChars,
          { yPercent: 0 },
          {
            yPercent: -120,
            duration: 0.52,
            stagger: 0.026,
            ease: "power3.inOut",
            force3D: true,
          },
          0
        )
        .fromTo(
          outBackChars,
          { yPercent: 0 },
          {
            yPercent: -120,
            duration: 0.54,
            stagger: 0.026,
            ease: "power3.inOut",
            force3D: true,
          },
          0.045
        )
        .fromTo(
          inFrontChars,
          { yPercent: 120 },
          {
            yPercent: 0,
            duration: 0.56,
            stagger: 0.026,
            ease: "power3.out",
            force3D: true,
          },
          0.1
        )
        .fromTo(
          inBackChars,
          { yPercent: 120 },
          {
            yPercent: 0,
            duration: 0.58,
            stagger: 0.026,
            ease: "power3.out",
            force3D: true,
          },
          0.15
        );
    };

    const intervalId = window.setInterval(runSwap, 3000);

    return () => {
      window.clearInterval(intervalId);
      activeTl?.kill();
    };
  }, [isLoading]);

  return (
    <section className="landing-section" id="hero">
      <div className="landing-grid">
        <div className="hero-split">
          <div className="hero-left">
            <span className="mono-label hero-eyebrow">HELLO, I&apos;M</span>
            <h1 className="hero-name-lockup" aria-label="ABI BINU">
              <div
                className="hero-techtext-line hero-display-line"
                data-cursor="disable"
              >
                <TechText
                  text="ABI"
                  fontFamily="'Syne', sans-serif"
                  fontWeight={800}
                  fontSize={150}
                  letterSpacing={-0.05}
                  align="left"
                  color="#F4F4F2"
                  accentColor="#E5E5E0"
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                />
              </div>
              <div
                className="hero-techtext-line hero-display-line"
                data-cursor="disable"
              >
                <TechText
                  text="BINU"
                  fontFamily="'Syne', sans-serif"
                  fontWeight={800}
                  fontSize={150}
                  letterSpacing={-0.05}
                  align="left"
                  color="#F4F4F2"
                  accentColor="#E5E5E0"
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                />
              </div>
            </h1>
          </div>

          <div className="hero-center-gap" aria-hidden="true" />

          <div className="hero-right">
            <span className="mono-label hero-eyebrow">A</span>
            <div className="hero-kinetic-stack" aria-live="polite">
              <div
                className="hero-kinetic-plane hero-kinetic-back"
                aria-hidden="true"
              >
                {ROLES.map((role, idx) => (
                  <KineticRoleLines
                    key={`back-${role}`}
                    role={role}
                    wordRef={(el) => {
                      backRoleRefs.current[idx] = el;
                    }}
                    className="kinetic-word-slot"
                  />
                ))}
              </div>
              <div
                className="hero-kinetic-plane hero-kinetic-front"
                aria-hidden="true"
              >
                {ROLES.map((role, idx) => (
                  <KineticRoleLines
                    key={`front-${role}`}
                    role={role}
                    wordRef={(el) => {
                      frontRoleRefs.current[idx] = el;
                    }}
                    className="kinetic-word-slot"
                  />
                ))}
              </div>
              <span className="sr-only-role">
                Full Stack Developer, Backend Engineer, .NET &amp; React Dev
              </span>
            </div>
          </div>
        </div>

        <HeroSculpture />

        <div className="hero-meta-bottom">
          <p className="hero-statement">
            Engineering high-throughput .NET API gateways, Clean Architecture
            microservices, and full-stack React &amp; PostgreSQL systems.
          </p>
          <div className="hero-scroll-cue">
            <span className="mono-label">00 // SCROLL TO EXPLORE</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landing;
