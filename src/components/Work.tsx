import { useRef } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import WorkImage, { PreviewLine } from "./WorkImage";
import "./styles/Work.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectItem {
  index: string;
  year: string;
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

const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    year: "2026",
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
    index: "02",
    year: "2026",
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
    index: "03",
    year: "2025",
    role: "LOW-LATENCY AUTOMATION",
    title: "m1-ob-scalper",
    subtitle: "Automated Market Data System",
    architecture:
      "High-frequency Python data ingestion and execution pipeline interfacing directly with MetaTrader 5 real-time market streams.",
    challenge:
      "Parsing live tick and market data feeds with minimal processing overhead under continuous stream throughput.",
    outcome:
      "Automated real-time feed ingestion and logic-driven execution workflows directly against live MetaTrader 5 data.",
    stack: ["Python", "MetaTrader 5", "Real-Time Streams", "Algorithmic Logic"],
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
];

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".work-card");
        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return;
          const nextCard = cards[idx + 1];
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 82%",
              end: "top 18%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="section-container work-inner">
        <div className="work-header">
          <div>
            <span className="mono-label work-kicker">
              02 // SELECTED WORK (FLAGSHIP SYSTEMS)
            </span>
            <h2 className="work-heading">SELECTED PROJECTS</h2>
          </div>
          <p className="work-subheading">
            Enterprise simulation platforms, reverse-proxy gateways, and
            real-time automated data pipelines built for production resilience.
          </p>
        </div>

        <div className="work-stack">
          {PROJECTS.map((project, idx) => (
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
                    <h3 className="work-card-title">{project.title}</h3>
                    <span className="mono-label work-card-subtitle">
                      {project.subtitle}
                    </span>
                  </div>

                  <dl className="work-card-specs">
                    <div className="work-spec-row">
                      <dt className="mono-label">ARCHITECTURE</dt>
                      <dd>{project.architecture}</dd>
                    </div>
                    <div className="work-spec-row">
                      <dt className="mono-label">CHALLENGE</dt>
                      <dd>{project.challenge}</dd>
                    </div>
                    <div className="work-spec-row">
                      <dt className="mono-label">OUTCOME</dt>
                      <dd>{project.outcome}</dd>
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
