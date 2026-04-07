import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from "react-icons/fi";
import profileImg from "../assets/portfolio.png";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        paddingTop: 80,
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background orbs */}
      <div style={{
        position: "absolute", top: "10%", right: "5%",
        width: 480, height: 480, borderRadius: "50%",
        background: "var(--accent-glow)",
        filter: "blur(90px)",
        pointerEvents: "none",
        opacity: 0.8,
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "25%",
        width: 260, height: 260, borderRadius: "50%",
        background: "rgba(14, 165, 233, 0.08)",
        filter: "blur(70px)",
        pointerEvents: "none",
      }} />
      {/* Subtle dot grid */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        opacity: 0.4,
        maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 40%, transparent 100%)",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          style={{ flex: 1, maxWidth: 620 }}
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "var(--surface2)", border: "1px solid var(--border)",
              borderRadius: 20, padding: "6px 14px", fontSize: "0.8rem",
              color: "var(--accent)", fontWeight: 600, marginBottom: 28,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={fadeUp} style={{ fontSize: "1.15rem", color: "var(--subtext)", marginBottom: 8, fontWeight: 500 }}>
            Hi there, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1 variants={fadeUp} style={{
            fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
            fontWeight: 800, lineHeight: 1.1,
            color: "var(--text)", marginBottom: 16,
          }}>
            Mohiminul <span style={{ color: "var(--accent)" }}>Islam</span>
          </motion.h1>

          {/* Typing */}
          <motion.div variants={fadeUp} style={{ marginBottom: 24, fontSize: "clamp(1.2rem, 3vw, 1.7rem)", fontWeight: 600, color: "var(--subtext)", minHeight: 48 }}>
            <TypeAnimation
              sequence={[
                "Flutter Developer", 2200,
                "Mobile App Engineer", 2200,
                "AI-Assisted Developer", 2200,
                "Cross-Platform Specialist", 2200,
              ]}
              wrapper="span"
              speed={55}
              deletionSpeed={70}
              repeat={Infinity}
              style={{ color: "var(--accent)" }}
            />
          </motion.div>

          {/* Bio */}
          <motion.p variants={fadeUp} style={{
            fontSize: "1rem", color: "var(--subtext)", lineHeight: 1.75,
            maxWidth: 560, marginBottom: 36,
          }}>
            Building production-ready cross-platform mobile apps that ship to real users.
            2+ years at <strong style={{ color: "var(--text)" }}>Softify BD Ltd</strong>, delivering 4 live Play Store apps
            across business, education, telecom, and GPS tracking.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 40 }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="accent-btn"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="outline-btn"
            >
              Contact Me <FiArrowRight />
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={fadeUp} style={{ display: "flex", gap: 14 }}>
            {[
              { icon: <FiGithub />,   href: "https://github.com/mohiminulsemon",            label: "GitHub" },
              { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/mohiminul-islam/", label: "LinkedIn" },
              { icon: <FiMail />,     href: "mailto:mohiminulsemon80@gmail.com",             label: "Email" },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.93 }}
                title={s.label}
                style={{
                  width: 42, height: 42, borderRadius: 10, fontSize: "1.2rem",
                  background: "var(--surface)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--subtext)", textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--subtext)"; e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Profile Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
          className="hero-photo-wrapper"
        >
          <div style={{
            position: "relative",
            width: 300,
            height: 300,
          }}>
            {/* Outer glow ring */}
            <div style={{
              position: "absolute",
              inset: -3,
              borderRadius: "50%",
              background: "var(--accent-gradient)",
              zIndex: 0,
              filter: "blur(1px)",
            }} />
            {/* Inner white/surface gap */}
            <div style={{
              position: "absolute",
              inset: 3,
              borderRadius: "50%",
              background: "var(--bg)",
              zIndex: 1,
            }} />
            {/* Photo */}
            <img
              src={profileImg}
              alt="Mohiminul Islam"
              style={{
                position: "absolute",
                inset: 7,
                width: "calc(100% - 14px)",
                height: "calc(100% - 14px)",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center top",
                zIndex: 2,
                display: "block",
              }}
            />
            {/* Subtle bottom shadow/glow */}
            <div style={{
              position: "absolute",
              bottom: -20,
              left: "50%",
              transform: "translateX(-50%)",
              width: "70%",
              height: 30,
              borderRadius: "50%",
              background: "var(--accent)",
              opacity: 0.18,
              filter: "blur(16px)",
              zIndex: 0,
            }} />
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 768px) {
          .hero-photo-wrapper {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
