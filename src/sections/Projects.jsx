import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    id: 1,
    year: "2026",
    award: "2ND PLACE — HACKMT 2026",
    name: "CLINIQ CARE",
    description: "Cloud-based application to analyze medication conflicts using OCR and FDA data. Built with Azure OpenAI and LangChain on a full-stack architecture. Deployed in 36 hours as a scalable healthcare solution.",
    stack: ["Azure OpenAI", "LangChain", "OCR", "Full Stack"],
    type: "HEALTHCARE AI"
  },
  {
    id: 2,
    year: "2025",
    award: "HACKER'S CHOICE — HACKMT 2025",
    name: "BLUEBUDDY",
    description: "AI-powered wellness check-in application using automated phone calls. Features patient response tracking and automated caregiver summaries. Built end-to-end in a competitive hackathon environment.",
    stack: ["AI", "Voice Automation", "Full Stack"],
    type: "WELLNESS AI"
  },
  {
    id: 3,
    year: "2025",
    award: "1ST PLACE & SCHOLARSHIP — INVESTMENT CHALLENGE",
    name: "PORTFOLIO OPTIMIZER",
    description: "Quantitative trading strategy using Python, Excel, and financial modeling to analyze market data and outperform competing portfolios. Applied data validation and structured decision-making.",
    stack: ["Python", "Excel", "Financial Modeling", "Data Analysis"],
    type: "QUANTITATIVE FINANCE"
  },
  {
    id: 4,
    year: "2026",
    award: "ACTIVE RESEARCH",
    name: "ANOMALY DETECTION",
    description: "Cybersecurity research under Dr. Arpan Sainju. Designing ML models (autoencoders, Random Forest, LSTM) to detect phishing-related credential abuse through behavioral analysis and risk scoring.",
    stack: ["Python", "TensorFlow", "LSTM", "Autoencoders", "Random Forest"],
    type: "CYBERSECURITY ML"
  }
];

function ProjectRow({ project, index, hoveredId, setHoveredId }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isHovered = hoveredId === project.id;
  const isDimmed = hoveredId !== null && !isHovered;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.15 }}
      onMouseEnter={() => setHoveredId(project.id)}
      onMouseLeave={() => setHoveredId(null)}
      style={{
        padding: "48px 0",
        borderBottom: "1px solid #999999",
        paddingLeft: isHovered ? "24px" : "0",
        borderLeft: isHovered ? "2px solid #ffffff" : "2px solid transparent",
        opacity: isDimmed ? 0.4 : 1,
        transition: "all 300ms ease",
        cursor: "default"
      }}
    >
      {/* Top row — year + award */}
      <div style={{
        display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: "16px"
      }}>
        <span className="mono-small" style={{ color: "#999999" }}>{project.year}</span>
        <span className="mono-small" style={{
          color: "#999999",
          border: "1px solid #999999",
          borderRadius: "6px",
          padding: "4px 12px"
        }}>
          {project.award}
        </span>
      </div>

      {/* Project name */}
      <h3 className="display-section" style={{ color: "#ffffff", margin: "8px 0" }}>
        {project.name}
      </h3>

      {/* Type */}
      <p className="mono-small" style={{ color: "#999999", marginBottom: "16px" }}>
        {project.type}
      </p>

      {/* Description */}
      <p style={{
        fontFamily: "var(--font-body)",
        fontSize: "16px", lineHeight: "1.6",
        color: "#999999", maxWidth: "700px", marginBottom: "16px"
      }}>
        {project.description}
      </p>

      {/* Stack pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="mono-small"
            style={{
              color: "#ffffff",
              border: "1px solid #999999",
              borderRadius: "6px",
              padding: "6px 12px"
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="projects" style={{
      backgroundColor: "#000000",
      padding: "120px 48px"
    }}>

      <p className="mono-label" style={{ color: "#999999", marginBottom: "24px" }}>
        SELECTED WORK
      </p>

      <h2 className="display-feature" style={{ color: "#ffffff", marginBottom: "64px" }}>
        PROJECTS
      </h2>

      <div>
        {projects.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
          />
        ))}
      </div>

      {/* GitHub CTA */}
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <a
          href="https://github.com/DarshanPatel2001"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          VIEW ALL ON GITHUB
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects {
            padding: 80px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}