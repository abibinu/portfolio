import { useEffect, useMemo, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "./SplitText";
import WorkImage, { PreviewLine } from "./WorkImage";
import "./styles/Work.css";

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = "all" | "enterprise" | "automation" | "mobile";

interface ProjectItem {
  index: string;
  year: string;
  category: Exclude<ProjectCategory, "all">;
  role: string;
  title: string;
  subtitle: string;
  architecture: string;
  challenge: string;
  outcome: string;
  stack: string[];
  diagramLabel: string;
  previewLines: PreviewLine[];
  previewFooter: string;
  liveUrl?: string;
  sourceUrl: string;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL PROJECTS" },
  { id: "enterprise", label: "ENTERPRISE & C#" },
  { id: "automation", label: "PYTHON & ML" },
  { id: "mobile", label: "MOBILE & FULL-STACK" },
];

const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    year: "2026",
    category: "enterprise",
    role: "DISTRIBUTED SYSTEMS & SECURITY",
    title: "Custom Lightweight API Gateway",
    subtitle: "Reverse Proxy & Traffic Controller",
    architecture:
      "Centralized .NET 10 and YARP reverse proxy orchestrating dynamic routing, load balancing, and traffic control across downstream microservice clusters.",
    challenge:
      "Mitigating unauthorized requests and DDoS traffic at the edge while preserving cross-service observability and predictable failure payloads.",
    outcome:
      "Implemented centralized JWT validation, System.Threading.RateLimiting fixed-window throttling, X-Correlation-ID tracing, and standardized JSON error handling.",
    stack: ["C#", ".NET 10", "YARP", "ASP.NET Core", "JWT", "Rate Limiting"],
    diagramLabel: "YARP EDGE PROXY PIPELINE",
    previewLines: [
      { prefix: "IN", text: "Edge JWT Auth & Fixed-Window Limiter", badge: "429" },
      { prefix: "ID", text: "Inject X-Correlation-ID Header", badge: "TRACE" },
      { prefix: "RT", text: "YARP Dynamic Cluster Load Balancer", badge: "PROXY" },
      { prefix: "ER", text: "Unified JSON Exception Middleware", badge: "RESILIENT" },
    ],
    previewFooter: ".NET 10 · YARP REVERSE PROXY · DDOS DEFENSE",
    sourceUrl: "https://github.com/abibinu/api-gateway",
  },
  {
    index: "02",
    year: "2026",
    category: "enterprise",
    role: "FULL-STACK & CLEAN ARCHITECTURE",
    title: "AegisTrader",
    subtitle: "Enterprise Financial Simulation Platform",
    architecture:
      "ASP.NET Core backend structured with Clean Architecture layers paired with an interactive React.js client and PostgreSQL persistence.",
    challenge:
      "Enforcing strict domain rule encapsulation and layer decoupling while querying complex multi-table financial transactions and analytics.",
    outcome:
      "Delivered an enterprise-grade simulation platform backed by a scalable PostgreSQL schema and maintainable, decoupled domain services.",
    stack: ["React.js", "ASP.NET Core", "PostgreSQL", "Clean Architecture", "C#"],
    diagramLabel: "ENTERPRISE SIMULATION ARCHITECTURE",
    previewLines: [
      { prefix: "01", text: "React.js Client -> REST API", badge: "UI" },
      { prefix: "02", text: "ASP.NET Core Application Layer", badge: "CQRS" },
      { prefix: "03", text: "Domain Entities & Simulation Rules", badge: "CORE" },
      { prefix: "04", text: "PostgreSQL Transaction & Analytics DB", badge: "DATA" },
    ],
    previewFooter: "CLEAN ARCHITECTURE · STRICT LAYER DECOUPLING",
    sourceUrl: "https://github.com/abibinu/AegisTrader",
  },
  {
    index: "03",
    year: "2025",
    category: "automation",
    role: "LOW-LATENCY AUTOMATION",
    title: "m1-ob-scalper",
    subtitle: "Automated Market Data System",
    architecture:
      "High-frequency Python data ingestion and execution pipeline interfacing directly with MetaTrader 5 real-time market streams.",
    challenge:
      "Parsing live tick and market data feeds with minimal processing overhead under resilient socket connection management.",
    outcome:
      "Automated real-time feed ingestion and logic-driven execution workflows directly against live MetaTrader 5 data.",
    stack: ["Python", "MetaTrader 5", "Pandas", "AsyncIO", "Algorithms"],
    diagramLabel: "MT5 REAL-TIME DATA PARSER",
    previewLines: [
      { prefix: "$", text: "mt5.initialize() -> stream_connected", badge: "LIVE" },
      { prefix: ">", text: "parse_tick_buffer(symbol='M1', window=64)", badge: "0.4ms" },
      { prefix: ">", text: "evaluate_order_block(imbalance=True)", badge: "SIGNAL" },
      { prefix: ">", text: "dispatch_execution_workflow()", badge: "AUTO" },
    ],
    previewFooter: "PYTHON · METATRADER 5 STREAM PIPELINE",
    sourceUrl: "https://github.com/abibinu/m1-ob-scalper",
  },
  {
    index: "04",
    year: "2025",
    category: "mobile",
    role: "CROSS-PLATFORM & BACKEND API",
    title: "Mental Health Companion App",
    subtitle: "Flutter & Express.js Wellness Platform",
    architecture:
      "Cross-platform Flutter (Dart) mobile application backed by a secure Express.js (Node.js) REST API and PostgreSQL database.",
    challenge:
      "Delivering responsive, empathetic mood-tracking UI flows across devices while securing user wellness telemetry and session logic.",
    outcome:
      "Constructed state-driven Flutter UI widgets and authenticated Node.js/Express endpoints for seamless cross-device mood tracking.",
    stack: ["Flutter", "Dart", "Express.js", "Node.js", "PostgreSQL", "REST API"],
    diagramLabel: "MOBILE WELLNESS STACK",
    previewLines: [
      { prefix: "UI", text: "Flutter State-Driven Wellness Widgets", badge: "DART" },
      { prefix: "GW", text: "Express.js Authenticated REST API", badge: "NODE" },
      { prefix: "DB", text: "PostgreSQL Mood & Journal Records", badge: "SQL" },
      { prefix: "OK", text: "Cross-Platform Responsive Telemetry", badge: "SYNC" },
    ],
    previewFooter: "FLUTTER · EXPRESS.JS · POSTGRESQL",
    sourceUrl: "https://github.com/abibinu/MENTAL_HEALTH_APP",
  },
  {
    index: "05",
    year: "2025",
    category: "enterprise",
    role: "INDUSTRIAL TRAINING · DJANGO MVT",
    title: "Clinic Management System",
    subtitle: "Faith InfoTech — Technopark Healthcare App",
    architecture:
      "Django MVT web application with ORM relational models, role-based department dashboards, and PostgreSQL integration.",
    challenge:
      "Shipping a complete multi-department doctor appointment and patient workflow application within a one-week intensive programme.",
    outcome:
      "Delivered a full working clinic management platform from requirements to deployment at Faith InfoTech, Technopark.",
    stack: ["Django", "Python", "MVT Architecture", "PostgreSQL", "Tailwind CSS"],
    diagramLabel: "DJANGO MVT CLINIC WORKFLOW",
    previewLines: [
      { prefix: "MD", text: "Django ORM Models & Migrations", badge: "SCHEMA" },
      { prefix: "VW", text: "Role-Based Multi-Department Views", badge: "RBAC" },
      { prefix: "TM", text: "Appointment & Patient Queue Engine", badge: "MVT" },
      { prefix: "DB", text: "PostgreSQL Relational Persistence", badge: "PROD" },
    ],
    previewFooter: "DJANGO MVT · FAITH INFOTECH TECHNOPARK",
    sourceUrl: "https://github.com/abibinu/CMS_PROJECT",
  },
  {
    index: "06",
    year: "2024",
    category: "mobile",
    role: "FULL-STACK WEB MARKETPLACE",
    title: "E-Commerce Platform",
    subtitle: "Digital Storefront & Catalogue System",
    architecture:
      "Full-stack web marketplace pairing categorized catalog browsing and checkout workflows with MongoDB NoSQL collections.",
    challenge:
      "Managing flexible multi-category product schemas, user authentication, and session state across desktop and mobile viewports.",
    outcome:
      "Built an optimized storefront with categorized catalog filtering, session management, and streamlined checkout flows.",
    stack: ["React", "PHP", "MongoDB", "Tailwind CSS", "REST API"],
    diagramLabel: "STOREFRONT CATALOG ENGINE",
    previewLines: [
      { prefix: "CT", text: "Categorized Product Catalog & Filter", badge: "UI" },
      { prefix: "AU", text: "Session & Auth Middleware Layer", badge: "AUTH" },
      { prefix: "DB", text: "MongoDB NoSQL Product Collections", badge: "NOSQL" },
      { prefix: "TX", text: "Checkout & Order Persistence Flow", badge: "ORDER" },
    ],
    previewFooter: "REACT · PHP · MONGODB STOREFRONT",
    sourceUrl: "https://github.com/abibinu/E-COMMERCE_SITE",
  },
  {
    index: "07",
    year: "2025",
    category: "automation",
    role: "MACHINE LEARNING & FASTAPI",
    title: "ML Disease Prediction Pipeline",
    subtitle: "Multi-Symptom Diagnostic Inference Service",
    architecture:
      "Scikit-Learn classification pipeline trained on medical symptom datasets and exposed via low-latency FastAPI inference endpoints.",
    challenge:
      "Evaluating multi-symptom diagnostic vectors accurately while serving rapid JSON predictions over a clean REST contract.",
    outcome:
      "Exported production FastAPI inference endpoints delivering high-accuracy symptom correlation predictions.",
    stack: ["Python", "Scikit-Learn", "FastAPI", "Pandas"],
    diagramLabel: "ML DIAGNOSTIC INFERENCE API",
    previewLines: [
      { prefix: "DF", text: "Pandas Symptom Vector Preprocessing", badge: "CLEAN" },
      { prefix: "ML", text: "Scikit-Learn Classification Pipeline", badge: "TRAIN" },
      { prefix: "API", text: "POST /predict -> FastAPI Endpoint", badge: "JSON" },
      { prefix: "OUT", text: "Diagnostic Confidence & Correlation", badge: "INFER" },
    ],
    previewFooter: "PYTHON · SCIKIT-LEARN · FASTAPI",
    sourceUrl: "https://github.com/abibinu/ML_projects",
  },
];

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const isFirstFilterRender = useRef(true);

  const filteredProjects = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (>= 768px): 3D perspective depth + masked line reveals
      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card");

        cards.forEach((card, idx) => {
          gsap.set(card, {
            transformPerspective: 1200,
            scale: 1,
            rotateX: 0,
            opacity: 1,
          });

          const revealLines = card.querySelectorAll<HTMLElement>(
            ".work-reveal-line"
          );
          if (revealLines.length > 0) {
            gsap.fromTo(
              revealLines,
              { yPercent: 105 },
              {
                yPercent: 0,
                duration: 0.72,
                stagger: 0.055,
                ease: "power3.out",
                force3D: true,
                clearProps: "transform",
                scrollTrigger: {
                  trigger: card,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          if (idx < cards.length - 1) {
            const nextCard = cards[idx + 1];

            gsap.to(card, {
              scale: 0.94,
              rotateX: 4,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: nextCard,
                start: "top 84%",
                end: "top 20%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            gsap.fromTo(
              nextCard,
              { rotateX: -3, scale: 0.985 },
              {
                rotateX: 0,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 88%",
                  end: "top 24%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });
      });

      // Mobile (< 768px): non-sticky staggered fade-up reveals
      mm.add("(max-width: 767px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card");
        cards.forEach((card, idx) => {
          gsap.fromTo(
            card,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: Math.min(idx, 2) * 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    }, sectionRef);

    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
    } else {
      ScrollTrigger.refresh();
    }
    return () => ctx.revert();
  }, [filteredProjects]);

  return (
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="section-container work-inner">
        <div className="work-header">
          <div>
            <span className="mono-label work-kicker">
              03 // SELECTED WORK ({filteredProjects.length} SYSTEMS)
            </span>
            <SplitText
              tag="h2"
              text="SELECTED PROJECTS"
              className="work-heading"
              splitType="words, chars"
              from={{ opacity: 0, y: 36, filter: "blur(5px)" }}
              to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              delay={24}
              duration={0.9}
              ease="power3.out"
              hoverEffect="lift"
              textAlign="left"
              rootMargin="-40px"
            />
          </div>
          <p className="work-subheading">
            Enterprise simulation platforms, reverse-proxy gateways, automated
            data pipelines, and full-stack applications.
          </p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={filter === cat.id}
              className={`work-filter-pill ${
                filter === cat.id ? "is-active" : ""
              }`}
              onClick={() => setFilter(cat.id)}
              data-cursor="disable"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="work-stack">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.index}
              className="work-card"
              style={{ "--card-index": idx } as React.CSSProperties}
            >
              <div className="work-card-meta">
                <span className="mono-label work-card-index">
                  {project.index}
                </span>
                <span className="mono-label work-card-role">
                  {project.year} · {project.role}
                </span>
              </div>

              <div className="work-card-body">
                <div className="work-card-content">
                  <div>
                    <h3 className="work-card-title">
                      <span className="work-reveal-mask">
                        <span className="work-reveal-line">
                          {project.title}
                        </span>
                      </span>
                    </h3>
                    <span className="work-reveal-mask">
                      <span className="mono-label work-card-subtitle work-reveal-line">
                        {project.subtitle}
                      </span>
                    </span>
                  </div>

                  <dl className="work-card-specs">
                    <div className="work-spec-row">
                      <dt className="mono-label">ARCHITECTURE</dt>
                      <dd>
                        <span className="work-reveal-mask">
                          <span className="work-reveal-line">
                            {project.architecture}
                          </span>
                        </span>
                      </dd>
                    </div>
                    <div className="work-spec-row">
                      <dt className="mono-label">CHALLENGE</dt>
                      <dd>
                        <span className="work-reveal-mask">
                          <span className="work-reveal-line">
                            {project.challenge}
                          </span>
                        </span>
                      </dd>
                    </div>
                    <div className="work-spec-row">
                      <dt className="mono-label">OUTCOME</dt>
                      <dd>
                        <span className="work-reveal-mask">
                          <span className="work-reveal-line">
                            {project.outcome}
                          </span>
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="work-card-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="work-stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="work-card-actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-cta-primary"
                        data-cursor="disable"
                      >
                        <span>LIVE PROJECT</span>
                        <MdArrowOutward aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className="work-cta-disabled"
                        aria-disabled="true"
                        title="Live deployment coming soon"
                      >
                        <span>LIVE PROJECT · COMING SOON</span>
                      </span>
                    )}
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-cta-primary"
                      data-cursor="disable"
                    >
                      <span>SOURCE</span>
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <WorkImage
                  index={project.index}
                  diagramLabel={project.diagramLabel}
                  lines={project.previewLines}
                  footerNote={project.previewFooter}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
