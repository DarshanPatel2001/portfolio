import { motion } from "framer-motion";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section style={{
      height: "100vh",
      backgroundColor: "#000000",
      position: "relative",
      overflow: "hidden",
      display: "flex",
      alignItems: "flex-end"
    }}>

      {/* Subtle spotlight background effect */}
      <div style={{
        position: "absolute",
        top: "20%", left: "10%",
        width: "800px", height: "800px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      {/* Main content */}
      <div style={{
        padding: "0 48px 80px 48px",
        width: "100%"
      }}>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="display-monumental" style={{ color: "#ffffff" }}>
            DARSHAN<br />PATEL
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          style={{ marginTop: "24px" }}
        >
          <p className="mono-label" style={{ color: "#999999", fontSize: "16px", letterSpacing: "2px" }}>
            FULL STACK ENGINEER
          </p>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
          style={{ marginTop: "12px" }}
        >
          <p className="mono-small" style={{ color: "#999999" }}>
            MTSU · CS · 2026 · MURFREESBORO, TN · OPEN TO RELOCATION
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          style={{ marginTop: "48px", display: "flex", gap: "16px", flexWrap: "wrap" }}
        >
  <Link to="projects" smooth={true} duration={800} offset={-56}>
    <button className="btn-primary">VIEW PROJECTS</button>
  </Link>
  <a
    href="/Darshan_Patel_Resume.pdf"
    download="Darshan_Patel_Resume.pdf"
    className="btn-primary"
    style={{ border: "1px solid #999999", color: "#999999" }}
  >
    DOWNLOAD RESUME
  </a>
</motion.div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "32px", left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "8px"
      }}>
        <span className="mono-small" style={{ color: "#999999" }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px", height: "40px",
            backgroundColor: "#999999"
          }}
        />
      </div>

      {/* Mobile padding fix */}
      <style>{`
        @media (max-width: 768px) {
          section > div:nth-child(2) {
            padding: 0 24px 48px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}