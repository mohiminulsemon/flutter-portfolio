import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { HiSun, HiMoon, HiMenu, HiX } from "react-icons/hi";

const links = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Education",  href: "#education" },
  { label: "Blog",       href: "#blog" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("#home");
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: update active link as sections come into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-64px 0px -52% 0px", threshold: 0.01 }
    );
    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "var(--navbar-bg)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        transition: "background 0.35s, border-color 0.35s, backdrop-filter 0.35s",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={() => handleNav("#home")}
          whileHover={{ scale: 1.04 }}
          style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: 9,
            background: "var(--accent-gradient)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: "1.1rem", color: "#fff",
            boxShadow: "0 3px 12px var(--accent-glow)",
          }}>M</div>
          <span style={{ fontWeight: 800, fontSize: "1rem", color: "var(--text)", letterSpacing: "-0.01em" }}>Mohiminul</span>
        </motion.a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="hidden-mobile">
          {links.map((l) => (
            <a
              key={l.href}
              onClick={() => handleNav(l.href)}
              className={`nav-link${active === l.href ? " active" : ""}`}
            >
              {l.label}
            </a>
          ))}
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.88 }}
            whileHover={{ scale: 1.1 }}
            style={{
              background: "var(--surface2)", border: "1px solid var(--border)",
              borderRadius: 8, width: 36, height: 36, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text)", fontSize: "1.1rem",
            }}
          >
            {dark ? <HiSun /> : <HiMoon />}
          </motion.button>
        </div>

        {/* Mobile controls */}
        <div style={{ display: "flex", gap: 10, alignItems: "center" }} className="show-mobile">
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.88 }}
            style={{
              background: "var(--surface2)", border: "1px solid var(--border)",
              borderRadius: 8, width: 34, height: 34, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text)", fontSize: "1rem",
            }}
          >{dark ? <HiSun /> : <HiMoon />}</motion.button>
          <motion.button
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.88 }}
            style={{
              background: "var(--surface2)", border: "1px solid var(--border)",
              borderRadius: 8, width: 34, height: 34, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text)", fontSize: "1.2rem",
            }}
          >{open ? <HiX /> : <HiMenu />}</motion.button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: "var(--surface)", borderBottom: "1px solid var(--border)",
              overflow: "hidden",
            }}
          >
            {links.map((l) => (
              <div
                key={l.href}
                onClick={() => handleNav(l.href)}
                style={{
                  padding: "14px 24px", borderBottom: "1px solid var(--border)",
                  color: active === l.href ? "var(--accent)" : "var(--text)",
                  fontWeight: 500, cursor: "pointer", fontSize: "0.95rem",
                }}
              >{l.label}</div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </motion.nav>
  );
}
