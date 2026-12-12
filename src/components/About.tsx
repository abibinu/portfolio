import { useEffect, useRef, useState } from "react";
import { MdAdd, MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "./SplitText";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger);

interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
  stack: string[];
}

interface TimelineItem {
  index: string;
  period: string;
  kind: string;
  title: string;
  organization: string;
  detail: string;
  meta: string;
  link?: string;
}

interface CertificationItem {
  index: string;
  issuer: string;
  title: string;
  badge: string;
  link: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Backend & API Gateway Engineering",
    summary: "ASP.NET Core, .NET 10 YARP reverse proxies, and Django REST APIs.",
    details:
      "Designing high-throughput API gateways, secure microservice clusters, and modular web backends grounded in Clean Architecture, Dependency Injection, and resilient error pipelines.",
    deliverables: [
      "YARP dynamic routing, load balancing & traffic control",
      "Centralized edge JWT validation & fixed-window rate limiting",
      "Distributed X-Correlation-ID request tracing",
      "Standardized JSON error handling & Clean Architecture layers",
    ],
    stack: ["C#", ".NET 10", "ASP.NET Core", "YARP", "Python", "Django"],
  },
  {
    index: "02",
    title: "Full-Stack Web & Cross-Platform UI",
    summary: "Interactive React.js frontends, Express.js services, and Flutter.",
    details:
      "Building responsive client applications and full-stack web platforms with strict separation between presentation, domain rules, and persistence layers.",
    deliverables: [
      "Interactive React.js financial & administrative interfaces",
      "Django MVT workflows & Express.js (Node.js) REST services",
      "Cross-platform Flutter & Dart client interfaces",
      "End-to-end feature delivery from schema to browser UI",
    ],
    stack: ["React.js", "JavaScript", "Express.js", "Flutter", "Dart", "HTML/CSS"],
  },
  {
    index: "03",
    title: "Data Modeling & Automated Market Systems",
    summary: "PostgreSQL, MongoDB, SQL Server, and MetaTrader 5 feeds.",
    details:
      "Structuring scalable relational and document schemas for complex transaction analytics alongside low-latency Python automation interfacing directly with real-time market streams.",
    deliverables: [
      "Normalized PostgreSQL schemas for financial transactions",
      "High-frequency Python parsing over MetaTrader 5 live feeds",
      "Logic-driven algorithmic workflow automation",
      "MongoDB, SQL Server & SQLite data integrations",
    ],
    stack: ["PostgreSQL", "MongoDB", "SQL Server", "SQLite", "MetaTrader 5"],
  },
  {
    index: "04",
    title: "Cloud Security, DevOps & Architecture",
    summary: "AWS, Docker, Git/GitHub, and cloud security fundamentals.",
    details:
      "Applying cloud security principles, containerized environments, and disciplined version control to ship maintainable software across enterprise and academic builds.",
    deliverables: [
      "Clean Architecture & strict domain rule encapsulation",
      "Microservices decoupling & DDoS rate-limit protection",
      "Docker containerization & AWS cloud deployment",
      "Git/GitHub collaborative workflows & CI readiness",
    ],
    stack: ["AWS", "Docker", "Git/GitHub", "Clean Architecture", "Microservices"],
  },
];

const TIMELINE: TimelineItem[] = [
  {
    index: "01",
    period: "2025 — 2027",
    kind: "EDUCATION — ONGOING",
    title: "Master of Computer Applications (MCA)",
    organization: "MACFAST, Tiruvalla — Mahatma Gandhi University",
    detail:
      "Graduate specialization in distributed backend systems, clean software architecture, and data engineering.",
    meta: "CGPA 9.04 (1ST SEM) · 8.96 (2ND SEM)",
  },
  {
    index: "02",
    period: "1-WEEK TRAINING",
    kind: "EXPERIENCE — INDUSTRIAL TRAINING",
    title: "Django Web Development Trainee",
    organization: "Faith InfoTech, Technopark, Thiruvananthapuram",
    detail:
      "Built and shipped an end-to-end clinic management system in Django using MVT architecture, ORM models, and relational database integration from requirements to completion.",
    meta: "PYTHON · DJANGO MVT · ORM",
    link: "https://github.com/abibinu/CMS_PROJECT",
  },
  {
    index: "03",
    period: "2022 — 2025",
    kind: "EDUCATION — GRADUATE",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "SAS, Konni — Mahatma Gandhi University",
    detail:
      "Core foundation in algorithms, object-oriented programming, database management systems, and web application development.",
    meta: "CGPA 7.79",
  },
];

const CERTIFICATIONS: CertificationItem[] = [
  {
    index: "01",
    issuer: "ASAP KERALA · KSIDC",
    title: "Dreamvestor 2.0 Grand Finale Finalist",
    badge: "STATE FINALIST",
    link: "https://drive.google.com/file/d/1gNevugKs8sqXrYWabcH1Q25zCNAOuGNW/view?usp=sharing",
  },
  {
    index: "02",
    issuer: "FREECODECAMP · MICROSOFT",
    title: "Foundational C# with Microsoft",
    badge: "CERTIFIED",
    link: "https://drive.google.com/file/d/1Ym36SmFeuZxEWAHvam5b4RUNsm6SD_6C/view?usp=sharing",
  },
  {
    index: "03",
    issuer: "GOOGLE · COURSERA",
    title: "Security Principles in Cloud Computing",
    badge: "CLOUD SEC",
    link: "https://coursera.org/share/cc51084c7a1bcb2f757f99360b66c2ff",
  },
  {
    index: "04",
    issuer: "IIT MADRAS · NPTEL",
    title: "Python for Data Science",
    badge: "NPTEL",
    link: "https://drive.google.com/file/d/1jIzg4Z9O9N3RtduPMy3Z1F49o-s6fkcr/view?usp=sharing",
  },
  {
    index: "05",
    issuer: "MACFAST · COMP. APPLICATIONS",
    title: "Viksit Bharat 2047: International Conference",
    badge: "CONFERENCE",
    link: "https://drive.google.com/file/d/1R3v1vuD5P-Go8GRodKoE6q2E62-S16lc/view?usp=sharing",
  },
  {
    index: "06",
    issuer: "IBM · COURSERA",
    title: "Generative AI: Prompt Engineering",
    badge: "GEN AI",
    link: "https://coursera.org/share/4d1023f4121b7acbe26986b42418c04b",
  },
  {
    index: "07",
    issuer: "IBM · COURSERA",
    title: "Exploratory Data Analysis for Machine Learning",
    badge: "DATA / ML",
    link: "https://coursera.org/share/2c552bbe2aa3f411e579f1e904b9321e",
  },
  {
    index: "08",
    issuer: "IBM · COURSERA",
    title: "Supervised Machine Learning: Regression",
    badge: "ML",
    link: "https://coursera.org/share/4d6af204632cdfe942ec6797ca0ef14f",
  },
  {
    index: "09",
    issuer: "CAPITAL INFOTECH",
    title: "Full Stack Web Development (MERN Stack)",
    badge: "A+ GRADE",
    link: "https://drive.google.com/file/d/1W9IiM2AN9PWNAqZwyjCBBDERbPuZQ4_a/view?usp=sharing",
  },
  {
    index: "10",
    issuer: "SGBS UNNATI FOUNDATION",
    title: "UNXT Soft Skill Development Program",
    badge: "LEADERSHIP",
    link: "https://drive.google.com/file/d/1Z3tEW_o44VKPW5gvBmitq1wtXELa8AxJ/view?usp=drive_link",
  },
];

const CERT_ROW_ONE = CERTIFICATIONS.slice(0, 5);
const CERT_ROW_TWO = CERTIFICATIONS.slice(5, 10);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineSectionRef = useRef<HTMLDivElement>(null);
  const timelineViewportRef = useRef<HTMLDivElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const timelineWatermarkRef = useRef<HTMLDivElement>(null);
  const timelineProgressRef = useRef<HTMLDivElement>(null);
  const certSectionRef = useRef<HTMLDivElement>(null);
  const certRowOneRef = useRef<HTMLDivElement>(null);
  const certRowTwoRef = useRef<HTMLDivElement>(null);

  const [openIndex, setOpenIndex] = useState<string | null>("01");
  const isFirstRender = useRef(true);

  const toggleRow = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Refresh ScrollTrigger once smoothly after CSS grid-template-rows transition settles
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 440);
    return () => window.clearTimeout(timer);
  }, [openIndex]);

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let certStopTimer = 0;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 2. Desktop (>= 768px): Pinned Horizontal Timeline with zero blank gap
      mm.add("(min-width: 768px)", () => {
        const pinSection = timelineSectionRef.current;
        const viewport = timelineViewportRef.current;
        const track = timelineTrackRef.current;
        const watermark = timelineWatermarkRef.current;
        const progress = timelineProgressRef.current;
        if (!pinSection || !viewport || !track) return;

        const getScrollDistance = () =>
          Math.max(240, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinSection,
            start: "top 72px",
            end: () => `+=${getScrollDistance() + 120}`,
            scrub: true,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: () => -getScrollDistance(),
            ease: "none",
          },
          0
        );

        if (watermark) {
          tl.to(
            watermark,
            {
              x: () => -getScrollDistance() * 0.35,
              ease: "none",
            },
            0
          );
        }

        if (progress) {
          tl.fromTo(
            progress,
            { scaleX: 0 },
            { scaleX: 1, ease: "none" },
            0
          );
        }

        // 3. Velocity-Skewed Opposing 2-Row Certificates Track (All 10 visible)
        const certSection = certSectionRef.current;
        const rowOne = certRowOneRef.current;
        const rowTwo = certRowTwoRef.current;
        if (certSection && rowOne && rowTwo) {
          gsap.set([rowOne, rowTwo], { transformPerspective: 1000 });

          const xOneTo = gsap.quickTo(rowOne, "x", {
            duration: 0.35,
            ease: "power3.out",
          });
          const xTwoTo = gsap.quickTo(rowTwo, "x", {
            duration: 0.35,
            ease: "power3.out",
          });
          const skewOneTo = gsap.quickTo(rowOne, "skewX", {
            duration: 0.4,
            ease: "power3.out",
          });
          const skewTwoTo = gsap.quickTo(rowTwo, "skewX", {
            duration: 0.4,
            ease: "power3.out",
          });
          const rotOneTo = gsap.quickTo(rowOne, "rotateY", {
            duration: 0.4,
            ease: "power3.out",
          });
          const rotTwoTo = gsap.quickTo(rowTwo, "rotateY", {
            duration: 0.4,
            ease: "power3.out",
          });

          ScrollTrigger.create({
            trigger: certSection,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const drift = (self.progress - 0.5) * 80;
              xOneTo(-drift);
              xTwoTo(drift);

              const vel = self.getVelocity();
              const skew = gsap.utils.clamp(-6, 6, vel / 240);
              const rot = gsap.utils.clamp(-4, 4, vel / 340);
              skewOneTo(skew);
              skewTwoTo(-skew);
              rotOneTo(rot);
              rotTwoTo(-rot);

              window.clearTimeout(certStopTimer);
              certStopTimer = window.setTimeout(() => {
                skewOneTo(0);
                skewTwoTo(0);
                rotOneTo(0);
                rotTwoTo(0);
              }, 90);
            },
          });
        }
      });

      // Mobile (< 768px): clean vertical stack with staggered fade-up reveals
      mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".timeline-card");
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        const certCards = gsap.utils.toArray<HTMLElement>(".cert-card");
        certCards.forEach((cert) => {
          gsap.fromTo(
            cert,
            { y: 26, opacity: 0, filter: "blur(4px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,filter",
              scrollTrigger: {
                trigger: cert,
                start: "top 90%",
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => {
      window.clearTimeout(certStopTimer);
      ctx.revert();
    };
  }, []);

  const renderCertCard = (cert: CertificationItem) => (
    <a
      key={cert.index}
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      className="cert-card"
      data-cursor="disable"
    >
      <div className="cert-card-top">
        <span className="mono-label cert-card-index">{cert.index}</span>
        <span className="mono-label cert-card-badge">{cert.badge}</span>
      </div>
      <h4 className="cert-card-title">{cert.title}</h4>
      <div className="cert-card-bottom">
        <span className="mono-label cert-card-issuer">{cert.issuer}</span>
        <span className="mono-label cert-card-verify">
          VERIFY <MdArrowOutward aria-hidden="true" />
        </span>
      </div>
    </a>
  );

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="section-container about-inner">
        <div className="about-header">
          <div className="about-header-meta">
            <span className="mono-label">01 // POSITIONING &amp; CAPABILITIES</span>
          </div>
          <div className="about-header-copy">
            <SplitText
              tag="h2"
              text="CLEAN ARCHITECTURE. HIGH-THROUGHPUT SYSTEMS."
              className="about-heading"
              splitType="words, chars"
              from={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              delay={20}
              duration={0.95}
              ease="power3.out"
              hoverEffect="lift"
              textAlign="left"
              rootMargin="-40px"
            />
            <p className="about-lead">
              Software Developer and MCA candidate (MACFAST, 9.04 / 8.96 SGPA)
              building high-throughput .NET API gateways, Clean Architecture
              microservices, and full-stack React and PostgreSQL platforms.
              Dreamvestor 2.0 Grand Finale finalist holding Microsoft, Google,
              and IIT Madras credentials, shipping systems from enterprise
              financial simulators to low-latency market data pipelines.
            </p>
          </div>
        </div>

        <div className="capabilities-list" role="list">
          {CAPABILITIES.map((item) => {
            const isOpen = openIndex === item.index;
            return (
              <div
                key={item.index}
                role="listitem"
                className={`capability-row ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="capability-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleRow(item.index)}
                  data-cursor="disable"
                >
                  <span className="mono-label capability-index">
                    {item.index}
                  </span>
                  <div className="capability-heading-group">
                    <h3 className="capability-title">{item.title}</h3>
                    <p className="capability-summary">{item.summary}</p>
                  </div>
                  <span className="capability-toggle-icon" aria-hidden="true">
                    <MdAdd />
                  </span>
                </button>

                <div className="capability-panel">
                  <div className="capability-panel-inner">
                    <div className="capability-panel-grid">
                      <div className="capability-spacer" />
                      <div className="capability-details">
                        <p className="capability-description">{item.details}</p>
                        <ul className="capability-deliverables">
                          {item.deliverables.map((del) => (
                            <li key={del}>{del}</li>
                          ))}
                        </ul>
                        <div className="capability-tags">
                          {item.stack.map((tech) => (
                            <span key={tech} className="capability-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pinned Horizontal Timeline (Desktop) / Vertical Stack (Mobile) */}
      <div className="timeline-pin-section" ref={timelineSectionRef}>
        <div className="timeline-sticky-frame">
          <div
            className="timeline-watermark"
            ref={timelineWatermarkRef}
            aria-hidden="true"
          >
            EXPERIENCE · EDUCATION · 2022—2027 · EXPERIENCE · EDUCATION · 2022—2027
          </div>

          <div className="section-container timeline-header-wrap">
            <div className="timeline-header">
              <span className="mono-label">
                01B — EXPERIENCE &amp; EDUCATION TIMELINE
              </span>
              <span className="mono-label timeline-scroll-hint">
                SCROLL TO ADVANCE →
              </span>
            </div>
          </div>

          <div className="timeline-viewport" ref={timelineViewportRef}>
            <div className="timeline-track" ref={timelineTrackRef}>
              {TIMELINE.map((entry) => (
                <article key={entry.index} className="timeline-card">
                  <div className="timeline-card-top">
                    <span className="mono-label timeline-index">
                      {entry.index} · {entry.period}
                    </span>
                    <span className="mono-label timeline-kind">{entry.kind}</span>
                  </div>
                  <div className="timeline-card-body">
                    <h3 className="timeline-title">{entry.title}</h3>
                    <p className="timeline-org">{entry.organization}</p>
                    <p className="timeline-detail">{entry.detail}</p>
                  </div>
                  <div className="timeline-card-footer">
                    <span className="mono-label timeline-score">{entry.meta}</span>
                    {entry.link && (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="timeline-source-link"
                        data-cursor="disable"
                      >
                        <span>CMS REPO</span>
                        <MdArrowOutward aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="section-container timeline-progress-wrap">
            <div className="timeline-progress-track">
              <div
                className="timeline-progress-fill"
                ref={timelineProgressRef}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Certifications — All 10 Visible in 2 Opposing Velocity-Skewed Rows */}
      <div className="credentials-block" ref={certSectionRef}>
        <div className="section-container credentials-header-row">
          <span className="mono-label credentials-kicker">
            01C — CERTIFICATIONS &amp; ACHIEVEMENTS (10 VERIFIED)
          </span>
        </div>

        <div className="section-container cert-rows-wrap">
          <div className="cert-row" ref={certRowOneRef}>
            {CERT_ROW_ONE.map(renderCertCard)}
          </div>
          <div className="cert-row" ref={certRowTwoRef}>
            {CERT_ROW_TWO.map(renderCertCard)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
