import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const contactDetails = [
  { label: "EMAIL", value: "darshanpatel8245@gmail.com", href: "mailto:darshanpatel8245@gmail.com" },
  { label: "PHONE", value: "(781) 658-0480", href: "tel:7816580480" },
  { label: "LINKEDIN", value: "linkedin.com/in/darshanpatelv", href: "https://linkedin.com/in/darshanpatelv" },
  { label: "LOCATION", value: "Murfreesboro, TN · Open to Relocation", href: null }
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" style={{
      backgroundColor: "#000000",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "120px 48px",
      borderTop: "1px solid #999999",
      position: "relative"
    }}>

      <div ref={ref}>
        {/* Eyebrow */}
        <motion.p
          className="mono-label"
          style={{ color: "#999999", marginBottom: "24px" }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          GET IN TOUCH
        </motion.p>

        {/* Monumental headline */}
        <motion.h2
          className="display-monumental"
          style={{ color: "#ffffff", lineHeight: 1.0 }}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.0 }}
        >
          LET'S
        </motion.h2>
        <motion.h2
          className="display-monumental"
          style={{ color: "#ffffff", lineHeight: 1.0 }}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          BUILD.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "18px", lineHeight: "1.6",
            color: "#999999", maxWidth: "500px", marginTop: "32px"
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        >
          Open to full-stack engineering roles, AI projects, and research collaborations.
          Available for onsite, hybrid, or remote. Open to relocation.
        </motion.p>

        {/* Contact details */}
        <motion.div
          style={{ marginTop: "64px", display: "flex", flexDirection: "column", gap: "20px" }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          {contactDetails.map((item) => (
            <div key={item.label} style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              <span className="mono-small" style={{ color: "#999999", minWidth: "80px" }}>
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="mono-plain"
                  style={{
                    color: "#ffffff", textDecoration: "none",
                    transition: "opacity 200ms ease"
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.6"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                >
                  {item.value}
                </a>
              ) : (
                <span className="mono-plain" style={{ color: "#ffffff" }}>{item.value}</span>
              )}
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          style={{ marginTop: "48px", display: "flex", gap: "16px", flexWrap: "wrap" }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
        >
          <a href="mailto:darshanpatel8245@gmail.com" className="btn-primary">
            SEND AN EMAIL
          </a>
          <a
            href="https://linkedin.com/in/darshanpatelv"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ border: "1px solid #999999", color: "#999999" }}
          >
            VIEW LINKEDIN
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute",
        bottom: "32px", left: "50%",
        transform: "translateX(-50%)",
        whiteSpace: "nowrap"
      }}>
        <p className="mono-small" style={{ color: "#999999" }}>
          © 2026 DARSHAN PATEL · BUILT WITH REACT & TAILWIND
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact {
            padding: 80px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}