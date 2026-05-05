import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    title: "FULL STACK DEVELOPER",
    org: "CLINIQ CARE · HACKMT 2026",
    date: "JAN 2026 – FEB 2026",
    details: "Medication conflict analysis using Azure OpenAI, LangChain, OCR, and FDA data. 2nd Place finish."
  },
  {
    title: "AI APP DEVELOPER",
    org: "BLUEBUDDY · HACKMT 2025",
    date: "JAN 2025 – FEB 2025",
    details: "AI-powered wellness check-in via automated calls. Hacker's Choice Award."
  },
  {
    title: "QUANTITATIVE ANALYST",
    org: "MTSU INVESTMENT CHALLENGE",
    date: "FEB 2025 – APR 2025",
    details: "1st Place and scholarship. Python + financial modeling + market data analysis."
  },
  {
    title: "CYBERSECURITY RESEARCHER",
    org: "UNDER DR. ARPAN SAINJU · MTSU",
    date: "2026 – PRESENT",
    details: "Anomaly detection models for phishing credential abuse. Autoencoders, LSTM, Random Forest."
  },
  {
    title: "TREASURER",
    org: "ACM · MTSU",
    date: "JUNE 2025 – PRESENT",
    details: "Manage finances, reporting, and technical event coordination for the CS club."
  }
];

const coursework = [
  "Database Management",
  "Data Structures & Algorithms",
  "Assembly & Computer Org",
  "Theory of Programming Languages",
  "Neural Networks",
  "Software Engineering"
];

export default function Experience() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const leftInView = useInView(leftRef, { once: true, margin: "-100px" });
  const rightInView = useInView(rightRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" style={{
      backgroundColor: "#000000",
      padding: "120px 48px"
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "80px"
      }}>

        {/* LEFT — Experience */}
        <motion.div
          ref={leftRef}
          initial={{ opacity: 0, x: -30 }}
          animate={leftInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mono-label" style={{
            color: "#999999",
            paddingBottom: "16px",
            borderBottom: "1px solid #999999",
            marginBottom: "48px"
          }}>
            EXPERIENCE
          </p>

          {experiences.map((exp, i) => (
            <div
              key={i}
              style={{
                paddingLeft: "20px",
                borderLeft: "1px solid #999999",
                marginBottom: "48px",
                transition: "border-color 200ms ease"
              }}
              onMouseEnter={e => e.currentTarget.style.borderLeftColor = "#ffffff"}
              onMouseLeave={e => e.currentTarget.style.borderLeftColor = "#999999"}
            >
              <p className="mono-label" style={{ color: "#ffffff" }}>{exp.title}</p>
              <p className="mono-small" style={{ color: "#999999", marginTop: "4px" }}>{exp.org}</p>
              <p className="mono-small" style={{ color: "#999999", marginTop: "4px" }}>{exp.date}</p>
              <p style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px", lineHeight: "1.6",
                color: "#999999", marginTop: "8px"
              }}>
                {exp.details}
              </p>
            </div>
          ))}
        </motion.div>

        {/* RIGHT — Education */}
        <motion.div
          ref={rightRef}
          initial={{ opacity: 0, x: 30 }}
          animate={rightInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mono-label" style={{
            color: "#999999",
            paddingBottom: "16px",
            borderBottom: "1px solid #999999",
            marginBottom: "48px"
          }}>
            EDUCATION
          </p>

          <div style={{
            border: "1px solid #999999",
            borderRadius: "6px",
            padding: "32px",
            backgroundColor: "#000000"
          }}>
            <p className="display-section" style={{ color: "#ffffff" }}>
              BACHELOR OF SCIENCE
            </p>
            <p className="display-section" style={{ color: "#ffffff", marginTop: "8px" }}>
              COMPUTER SCIENCE
            </p>
            <p className="mono-label" style={{ color: "#999999", marginTop: "24px" }}>
              MIDDLE TENNESSEE STATE UNIVERSITY
            </p>
            <p className="mono-small" style={{ color: "#999999", marginTop: "8px" }}>
              EXPECTED MAY 2026
            </p>
            <p className="mono-small" style={{ color: "#999999", marginTop: "4px" }}>
              MURFREESBORO, TN
            </p>

            <p className="mono-label" style={{ color: "#999999", marginTop: "32px", marginBottom: "16px" }}>
              RELEVANT COURSEWORK
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {coursework.map((course) => (
                <span
                  key={course}
                  className="mono-small"
                  style={{
                    color: "#ffffff",
                    border: "1px solid #999999",
                    borderRadius: "6px",
                    padding: "6px 12px"
                  }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience {
            padding: 80px 24px !important;
          }
          #experience > div {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}