import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2ND PLACE", label: "HackMT 2026" },
  { value: "1ST PLACE", label: "Investment Challenge 2025" },
  { value: "HACKER'S CHOICE", label: "HackMT 2025" },
  { value: "ACM TREASURER", label: "2025 – Present" },
];

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" style={{
      backgroundColor: "#000000",
      padding: "120px 48px"
    }}>

      <FadeIn delay={0}>
        <p className="mono-label" style={{ color: "#999999", marginBottom: "24px" }}>
          ABOUT
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <h2 className="display-feature" style={{ color: "#ffffff", marginBottom: "48px" }}>
          ENGINEER. RESEARCHER. BUILDER.
        </h2>
      </FadeIn>

      <FadeIn delay={0.3}>
        <p style={{
          fontFamily: "var(--font-body)", fontSize: "18px",
          lineHeight: "1.6", color: "#ffffff",
          maxWidth: "680px", marginBottom: "24px"
        }}>
          Computer Science student at Middle Tennessee State University, graduating May 2026.
          I work at the intersection of machine learning, full-stack development, and systems thinking —
          building software that is as precise as it is purposeful.
        </p>
      </FadeIn>

      <FadeIn delay={0.45}>
        <p style={{
          fontFamily: "var(--font-body)", fontSize: "18px",
          lineHeight: "1.6", color: "#ffffff",
          maxWidth: "680px"
        }}>
          Currently conducting cybersecurity research under Dr. Arpan Sainju, designing anomaly
          detection models to identify phishing-related credential abuse. When I'm not in the lab,
          I'm shipping products at hackathons or analyzing markets for the Investment Club.
        </p>
      </FadeIn>

      {/* Stats row */}
      <FadeIn delay={0.6}>
        <hr className="divider" style={{ marginTop: "80px", marginBottom: "48px" }} />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "48px"
        }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <p className="display-section" style={{ color: "#ffffff" }}>
                {stat.value}
              </p>
              <p className="mono-small" style={{ color: "#999999", marginTop: "8px" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          #about {
            padding: 80px 24px !important;
          }
          #about .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}