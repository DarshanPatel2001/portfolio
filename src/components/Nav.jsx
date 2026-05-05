import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";

const navLinks = ["about", "skills", "projects", "experience", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: "#000000", height: "56px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 48px",
        borderBottom: scrolled ? "1px solid #999999" : "1px solid transparent",
        transition: "border-color 300ms ease"
      }}>
        {/* LEFT — desktop nav links */}
        <div style={{ display: "flex", gap: "32px" }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={800}
              offset={-56}
              style={{
                fontFamily: "var(--font-mono)", fontSize: "12px",
                textTransform: "uppercase", letterSpacing: "1.4px",
                color: "#ffffff", cursor: "pointer", textDecoration: "none",
                transition: "opacity 200ms ease"
              }}
              onMouseEnter={e => e.target.style.opacity = "0.5"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >
              {link}
            </Link>
          ))}
        </div>

        {/* LEFT — mobile menu button */}
        <button
          className="mobile-nav"
          onClick={() => setMenuOpen(true)}
          style={{
            background: "none", border: "none", color: "#ffffff", cursor: "pointer",
            fontFamily: "var(--font-mono)", fontSize: "12px",
            textTransform: "uppercase", letterSpacing: "1.4px"
          }}
        >
          MENU
        </button>

        {/* CENTER — wordmark */}
        <span style={{
          position: "absolute", left: "50%", transform: "translateX(-50%)",
          fontFamily: "var(--font-display)", fontSize: "16px",
          textTransform: "uppercase", letterSpacing: "3px", color: "#ffffff"
        }}>
          DARSHAN
        </span>

        {/* RIGHT — contact button */}
        <a href="mailto:darshanpatel8245@gmail.com" className="btn-secondary">
          CONTACT
        </a>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              backgroundColor: "#000000",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "48px"
            }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                position: "absolute", top: "20px", right: "24px",
                background: "none", border: "none", color: "#999999",
                fontFamily: "var(--font-mono)", fontSize: "12px",
                textTransform: "uppercase", letterSpacing: "1.4px", cursor: "pointer"
              }}
            >
              CLOSE
            </button>
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link}
                smooth={true}
                duration={800}
                offset={-56}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-mono)", fontSize: "32px",
                  textTransform: "uppercase", letterSpacing: "1.4px",
                  color: "#ffffff", cursor: "pointer", textDecoration: "none"
                }}
              >
                {link}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </>
  );
}