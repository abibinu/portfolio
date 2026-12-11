import { useState } from "react";
import { MdAdd, MdRemove, MdArrowOutward } from "react-icons/md";
import "./styles/About.css";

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

const CREDENTIALS: string[] = [
  "Dreamvestor 2.0 Grand Finale Finalist — ASAP Kerala & KSIDC",
  "Foundational C# Certification — Microsoft & freeCodeCamp",
  "Security Principles in Cloud Computing — Google, Coursera",
  "Python for Data Science — IIT Madras, NPTEL",
  "Full Stack Web Development (MERN Stack, A+ Grade) — Capital Infotech",
  "Generative AI: Prompt Engineering — IBM, Coursera",
];

const About = () => {
  const [openIndex, setOpenIndex] = useState<string | null>("01");

  const toggleRow = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="about-section" id="about">
      <div className="section-container about-inner">
        <div className="about-header">
          <div className="about-header-meta">
            <span className="mono-label">01 // POSITIONING &amp; CAPABILITIES</span>
          </div>
          <div className="about-header-copy">
            <h2 className="about-heading">
              CLEAN ARCHITECTURE. HIGH-THROUGHPUT SYSTEMS.
            </h2>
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
                    {isOpen ? <MdRemove /> : <MdAdd />}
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

        <div className="timeline-block">
          <div className="timeline-header">
            <span className="mono-label">
              01B — EXPERIENCE &amp; EDUCATION TIMELINE
            </span>
          </div>

          <div className="timeline-list">
            {TIMELINE.map((entry) => (
              <div key={entry.index} className="timeline-row">
                <div className="timeline-meta-col">
                  <span className="mono-label timeline-index">
                    {entry.index} · {entry.period}
                  </span>
                  <span className="mono-label timeline-kind">{entry.kind}</span>
                </div>
                <div className="timeline-main-col">
                  <h3 className="timeline-title">{entry.title}</h3>
                  <p className="timeline-org">{entry.organization}</p>
                  <p className="timeline-detail">{entry.detail}</p>
                </div>
                <div className="timeline-side-col">
                  <span className="mono-label timeline-score">{entry.meta}</span>
                  {entry.link && (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noreferrer"
                      className="timeline-source-link"
                      data-cursor="disable"
                    >
                      <span>CMS REPO</span>
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="credentials-block">
            <span className="mono-label credentials-kicker">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </span>
            <div className="credentials-grid">
              {CREDENTIALS.map((cert) => (
                <div key={cert} className="credential-pill">
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
