import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLoading } from "../context/LoadingProvider";
import FluidGlass from "./FluidGlass";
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
  const heroSectionRef = useRef<HTMLElement>(null);
  const frontRoleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const backRoleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activeRoleIndexRef = useRef(0);
  const [backdropVersion, setBackdropVersion] = useState(0);
  const [isCompact, setIsCompact] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const t1 = window.setTimeout(() => setBackdropVersion((v) => v + 1), 320);
    const t2 = window.setTimeout(() => setBackdropVersion((v) => v + 1), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isLoading]);

  const drawHeroBackdrop = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number
    ) => {
      const heroEl = heroSectionRef.current;
      if (!heroEl) return;
      const heroRect = heroEl.getBoundingClientRect();
      if (heroRect.width < 1 || heroRect.height < 1) return;

      const sx = width / heroRect.width;
      const sy = height / heroRect.height;

      // 1. Copy TechText ("ABI" / "BINU") canvases directly at exact screen coordinates
      heroEl
        .querySelectorAll<HTMLCanvasElement>(".hero-techtext-line .tech-text-canvas")
        .forEach((canvasEl) => {
          if (canvasEl.width < 2 || canvasEl.height < 2) return;
          const r = canvasEl.getBoundingClientRect();
          ctx.drawImage(
            canvasEl,
            (r.left - heroRect.left) * sx,
            (r.top - heroRect.top) * sy,
            r.width * sx,
            r.height * sy
          );
        });

      // 2. Single-line labels (eyebrows + scroll cue)
      heroEl
        .querySelectorAll<HTMLElement>(
          ".hero-eyebrow, .hero-scroll-cue .mono-label"
        )
        .forEach((el) => {
          const text = el.textContent?.trim();
          if (!text) return;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const px = parseFloat(cs.fontSize) * sy;
          ctx.save();
          ctx.font = `${cs.fontWeight} ${px}px ${cs.fontFamily}`;
          ctx.fillStyle = cs.color;
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          if ("letterSpacing" in ctx) {
            ctx.letterSpacing =
              cs.letterSpacing !== "normal"
                ? `${parseFloat(cs.letterSpacing) * sx}px`
                : "0px";
          }
          const rendered =
            cs.textTransform === "uppercase" ? text.toUpperCase() : text;
          ctx.fillText(
            rendered,
            (r.left - heroRect.left) * sx,
            (r.top - heroRect.top + r.height / 2) * sy
          );
          ctx.restore();
        });

      // 3. Active rotating kinetic role lines ("Full Stack / Developer", etc.)
      const roleIdx = activeRoleIndexRef.current;
      const activeRoleEl = frontRoleRefs.current[roleIdx];
      const roleLines = ROLES[roleIdx].split("\n");
      if (activeRoleEl) {
        const frontCs = getComputedStyle(activeRoleEl);
        const px = parseFloat(frontCs.fontSize) * sy;
        const lineNodes = activeRoleEl.querySelectorAll<HTMLElement>(
          ".kinetic-role-line"
        );
        lineNodes.forEach((lineEl, lineIdx) => {
          const lineText = roleLines[lineIdx];
          if (!lineText) return;
          const r = lineEl.getBoundingClientRect();
          ctx.save();
          ctx.font = `${frontCs.fontWeight} ${px}px ${frontCs.fontFamily}`;
          ctx.fillStyle = frontCs.color;
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          if ("letterSpacing" in ctx) {
            ctx.letterSpacing =
              frontCs.letterSpacing !== "normal"
                ? `${parseFloat(frontCs.letterSpacing) * sx}px`
                : "0px";
          }
          ctx.fillText(
            lineText,
            (r.left - heroRect.left) * sx,
            (r.top - heroRect.top + r.height / 2) * sy
          );
          ctx.restore();
        });
      }

      // 4. Bottom positioning statement (word-wrapped)
      const stmtEl = heroEl.querySelector<HTMLElement>(".hero-statement");
      if (stmtEl?.textContent) {
        const r = stmtEl.getBoundingClientRect();
        const cs = getComputedStyle(stmtEl);
        const px = parseFloat(cs.fontSize) * sy;
        const lineHeight =
          cs.lineHeight === "normal"
            ? px * 1.55
            : parseFloat(cs.lineHeight) * sy;
        const maxW = r.width * sx;
        ctx.save();
        ctx.font = `${cs.fontWeight} ${px}px ${cs.fontFamily}`;
        ctx.fillStyle = cs.color;
        ctx.textBaseline = "top";
        ctx.textAlign = "left";
        if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
        const words = stmtEl.textContent.trim().split(/\s+/);
        let line = "";
        let y = (r.top - heroRect.top) * sy;
        const x = (r.left - heroRect.left) * sx;
        words.forEach((word) => {
          const test = line ? `${line} ${word}` : word;
          if (ctx.measureText(test).width > maxW && line) {
            ctx.fillText(line, x, y);
            line = word;
            y += lineHeight;
          } else {
            line = test;
          }
        });
        if (line) ctx.fillText(line, x, y);
        ctx.restore();
      }
    },
    []
  );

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
          activeRoleIndexRef.current = nextIndex;
          setBackdropVersion((v) => v + 1);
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
    <section className="landing-section" id="hero" ref={heroSectionRef}>
      {!isLoading && (
        <FluidGlass
          className="hero-fluid-glass"
          text=""
          background="rgba(0, 0, 0, 0.84)"
          transparentOutside
          onDrawBackdrop={drawHeroBackdrop}
          backdropVersion={backdropVersion}
          shape="torus"
          shapes={[
            "torus",
            "lens",
            "blob",
            "cube",
            "pill",
            "prism",
            "diamond",
          ]}
          size={isCompact ? 240 : 440}
          refraction={1.15}
          dispersion={0.08}
          reflection={1.25}
          frost={0.015}
          color="#F4F4F2"
          tint={0.04}
          shadow={0.45}
          elevation={0.45}
          interaction="follow"
          smoothness={0.36}
          wobble={0.55}
          spin={0.55}
          idle
          morphOnClick
          autoMorphInterval={1800}
          morphDuration={0.38}
          maxDevicePixelRatio={1.5}
          position={[0.5, 0.48]}
        />
      )}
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
