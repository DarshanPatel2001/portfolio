import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "LANGUAGES",
    skills: ["C++", "Python", "Java", "JavaScript", "SQL"]
  },
  {
    category: "MACHINE LEARNING",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "NumPy", "Matplotlib"]
  },
  {
    category: "WEB & BACKEND",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "HTML/CSS"]
  },
  {
    category: "TOOLS & CLOUD",
    skills: ["Git", "GitHub", "Azure", "LangChain", "PostgreSQL", "MySQL"]
  }
];

function SkillColumn({ group, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      <p className="mono-label" style={{ color: "#999999", marginBottom: "16px" }}>
        {group.category}
      </p>
      <hr className="divider" />
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px"
      }}>
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="mono-small"
            style={{
              color: "#ffffff",
              border: "1px solid #999999",
              borderRadius: "6px",
              padding: "8px 16px",
              cursor: "default",
              transition: "border-color 200ms ease"
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#ffffff"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#999999"}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{
      backgroundColor: "#000000",
      padding: "120px 48px"
    }}>

      <p className="mono-label" style={{ color: "#999999", marginBottom: "24px" }}>
        TECHNICAL SKILLS
      </p>

      <h2 className="display-feature" style={{ color: "#ffffff", marginBottom: "64px" }}>
        THE STACK
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "48px"
      }}>
        {skillGroups.map((group, i) => (
          <SkillColumn key={group.category} group={group} delay={i * 0.2} />
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #skills > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          #skills {
            padding: 80px 24px !important;
          }
          #skills > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}