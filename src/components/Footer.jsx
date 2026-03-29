import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

const links = [
  { label: "Home",      href: "#home" },
  { label: "About",     href: "#about" },
  { label: "Skills",    href: "#skills" },
  { label: "Projects",  href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Blog",      href: "#blog" },
  { label: "Contact",   href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{
      background: "var(--surface)",
      borderTop: "1px solid var(--border)",
      padding: "48px 24px 32px",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 36 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9, background: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: "1.1rem", color: "#fff",
            }}>M</div>
            <div>
              <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text)", lineHeight: 1 }}>Mohiminul Islam</p>
              <p style={{ fontSize: "0.75rem", color: "var(--subtext)" }}>Flutter Developer</p>
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {links.map((l) => (
              <a
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="nav-link"
                style={{ fontSize: "0.85rem" }}
              >{l.label}</a>
            ))}
          </div>

          {/* Social */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { icon: <FiGithub />,   href: "https://github.com/mohiminulsemon" },
              { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/mohiminul-islam/" },
              { icon: <FiMail />,     href: "mailto:mohiminulsemon80@gmail.com" },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: "var(--surface2)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--subtext)", textDecoration: "none", fontSize: "1rem",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--subtext)"; e.currentTarget.style.borderColor = "var(--border)"; }}
              >{s.icon}</motion.a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid var(--border)", paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ fontSize: "0.82rem", color: "var(--subtext)" }}>
            © 2026 Md. Mohiminul Islam. All rights reserved.
          </p>
          <p style={{ fontSize: "0.82rem", color: "var(--subtext)", display: "flex", alignItems: "center", gap: 5 }}>
            Designed &amp; Built with <FiHeart style={{ color: "#f87171" }} /> by Mohiminul
          </p>
        </div>
      </div>
    </footer>
  );
}
