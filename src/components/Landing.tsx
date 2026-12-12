import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLoading } from "../context/LoadingProvider";
import HeroSculpture from "./HeroSculpture";
import TechText from "./TechText";
import "./styles/Landing.css";

const ROLES = [
  "Full Stack\nDeveloper",
  "Backend\nEngineer",
  ".NET &\nReact Dev",
];

const Landing = () => {
  const { isLoading } = useLoading();
  const [roleIndex, setRoleIndex] = useState(0);
  const roleRef = useRef<HTMLSpanElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (isLoading) return;

    let tween: gsap.core.Tween | null = null;
    const intervalId = window.setInterval(() => {
      const el = roleRef.current;
      if (!el) return;

      tween?.kill();
      tween = gsap.to(el, {
        y: -24,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        force3D: true,
        onComplete: () => {
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        },
      });
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
      tween?.kill();
    };
  }, [isLoading]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const el = roleRef.current;
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
        force3D: true,
      }
    );
  }, [roleIndex]);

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
            <div className="hero-role-mask" aria-live="polite">
              <span className="hero-role-sizer" aria-hidden="true">
                {"Full Stack\nDeveloper"}
              </span>
              <span ref={roleRef} className="hero-role-item">
                {ROLES[roleIndex]}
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
