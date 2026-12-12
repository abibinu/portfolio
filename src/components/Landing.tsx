import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLoading } from "../context/LoadingProvider";
import HeroSculpture from "./HeroSculpture";
import TechText from "./TechText";
import "./styles/Landing.css";

const KINETIC_ROLES = ["ENGINEER", "DEVELOPER"] as const;

const KineticWordLayer = ({
  word,
  wordRef,
  className,
}: {
  word: string;
  wordRef: (el: HTMLSpanElement | null) => void;
  className: string;
}) => (
  <span ref={wordRef} className={className} aria-hidden="true">
    {Array.from(word).map((char, idx) => (
      <span key={`${word}-${idx}`} className="kinetic-char-mask">
        <span className="kinetic-char">{char}</span>
      </span>
    ))}
  </span>
);

const Landing = () => {
  const { isLoading } = useLoading();
  const frontWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const backWordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (isLoading) return;

    const frontWords = frontWordRefs.current;
    const backWords = backWordRefs.current;
    if (!frontWords[0] || !frontWords[1] || !backWords[0] || !backWords[1]) {
      return;
    }

    const getChars = (el: HTMLSpanElement | null) =>
      el ? Array.from(el.querySelectorAll<HTMLElement>(".kinetic-char")) : [];

    // Initial state: Front = ENGINEER (0), Back ghost = DEVELOPER (1)
    gsap.set(getChars(frontWords[0]), { yPercent: 0 });
    gsap.set(getChars(frontWords[1]), { yPercent: 118 });
    gsap.set(getChars(backWords[1]), { yPercent: 0 });
    gsap.set(getChars(backWords[0]), { yPercent: 118 });

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let currentFront = 0;
    let activeTl: gsap.core.Timeline | null = null;

    const runSwap = () => {
      if (document.visibilityState !== "visible") return;

      const nextFront = (currentFront + 1) % KINETIC_ROLES.length;
      const currentBack = (currentFront + 1) % KINETIC_ROLES.length;
      const nextBack = currentFront;

      const outFrontChars = getChars(frontWords[currentFront]);
      const inFrontChars = getChars(frontWords[nextFront]);
      const outBackChars = getChars(backWords[currentBack]);
      const inBackChars = getChars(backWords[nextBack]);

      activeTl?.kill();
      activeTl = gsap.timeline({
        onComplete: () => {
          gsap.set(outFrontChars, { yPercent: 118 });
          gsap.set(outBackChars, { yPercent: 118 });
          currentFront = nextFront;
        },
      });

      // Staggered character-by-character vertical wipe matching the reference motion
      activeTl
        .fromTo(
          outFrontChars,
          { yPercent: 0 },
          {
            yPercent: -118,
            duration: 0.56,
            stagger: 0.036,
            ease: "power3.inOut",
            force3D: true,
          },
          0
        )
        .fromTo(
          inFrontChars,
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 0.58,
            stagger: 0.036,
            ease: "power3.out",
            force3D: true,
          },
          0.08
        )
        .fromTo(
          outBackChars,
          { yPercent: 0 },
          {
            yPercent: -118,
            duration: 0.56,
            stagger: 0.034,
            ease: "power3.inOut",
            force3D: true,
          },
          0.02
        )
        .fromTo(
          inBackChars,
          { yPercent: 118 },
          {
            yPercent: 0,
            duration: 0.58,
            stagger: 0.034,
            ease: "power3.out",
            force3D: true,
          },
          0.1
        );
    };

    const intervalId = window.setInterval(runSwap, 3100);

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

          <div className="hero-right" aria-label="A Full Stack Developer and Engineer">
            <span className="hero-role-eyebrow">A Full Stack</span>
            <div className="hero-kinetic-stack">
              <div className="hero-kinetic-plane hero-kinetic-back" aria-hidden="true">
                {KINETIC_ROLES.map((word, idx) => (
                  <KineticWordLayer
                    key={`back-${word}`}
                    word={word}
                    wordRef={(el) => {
                      backWordRefs.current[idx] = el;
                    }}
                    className="kinetic-word-slot"
                  />
                ))}
              </div>
              <div className="hero-kinetic-plane hero-kinetic-front" aria-hidden="true">
                {KINETIC_ROLES.map((word, idx) => (
                  <KineticWordLayer
                    key={`front-${word}`}
                    word={word}
                    wordRef={(el) => {
                      frontWordRefs.current[idx] = el;
                    }}
                    className="kinetic-word-slot"
                  />
                ))}
              </div>
              <span className="sr-only-role">Full Stack Developer &amp; Engineer</span>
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
