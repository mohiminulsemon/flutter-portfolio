import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiExternalLink, FiClock, FiCalendar, FiBookOpen } from "react-icons/fi";
import { blogs } from "../data/blogs";

// Platform badge colours
const PLATFORM_COLORS = {
  Medium:   { bg: "#1A1A1A", text: "#FFFFFF" },
  "Dev.to": { bg: "#0A0A0A", text: "#FFFFFF" },
  LinkedIn: { bg: "#0077B5", text: "#FFFFFF" },
  Personal: { bg: "var(--accent)", text: "#FFFFFF" },
};

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const cardStagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

function BlogCard({ post, index }) {
  const platform = PLATFORM_COLORS[post.platform] || PLATFORM_COLORS.Personal;
  const isDisabled = !post.link || post.link === "#";

  return (
    <motion.div
      variants={fadeUp}
      style={{ height: "100%" }}
    >
      <motion.div
        className="card"
        style={{
          padding: "28px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
        }}
        whileHover={!isDisabled ? { translateY: -4 } : {}}
      >
        {/* Featured accent line */}
        {post.featured && (
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: "var(--accent-gradient)",
            borderRadius: "16px 16px 0 0",
          }} />
        )}

        {/* Top row: platform + date */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{
            background: platform.bg,
            color: platform.text,
            borderRadius: 6,
            padding: "3px 10px",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}>
            {post.platform}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: "0.75rem", color: "var(--subtext)", display: "flex", alignItems: "center", gap: 4 }}>
              <FiCalendar size={11} /> {post.date}
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--subtext)", display: "flex", alignItems: "center", gap: 4 }}>
              <FiClock size={11} /> {post.readTime}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: "1.05rem",
          fontWeight: 700,
          color: "var(--text)",
          lineHeight: 1.45,
          marginBottom: 10,
          letterSpacing: "-0.01em",
        }}>
          {post.title}
        </h3>

        {/* Subtitle */}
        <p style={{
          fontSize: "0.875rem",
          color: "var(--subtext)",
          lineHeight: 1.75,
          flexGrow: 1,
          marginBottom: 20,
        }}>
          {post.subtitle}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="tag"
              style={{ fontSize: "0.7rem", padding: "2px 10px" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={isDisabled ? undefined : post.link}
          target={isDisabled ? undefined : "_blank"}
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            fontSize: "0.85rem",
            fontWeight: 600,
            color: isDisabled ? "var(--subtext)" : "var(--accent)",
            textDecoration: "none",
            cursor: isDisabled ? "default" : "pointer",
            transition: "gap 0.2s",
            alignSelf: "flex-start",
          }}
          onMouseEnter={(e) => { if (!isDisabled) e.currentTarget.style.gap = "10px"; }}
          onMouseLeave={(e) => { e.currentTarget.style.gap = "7px"; }}
        >
          <FiBookOpen size={14} />
          {isDisabled ? "Coming Soon" : "Read Article"}
          {!isDisabled && <FiExternalLink size={13} />}
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function Blog() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  if (!blogs || blogs.length === 0) return null;

  return (
    <section id="blog" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            MY WRITING
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Articles &amp; <span>Blog</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          <motion.div
            variants={cardStagger}
            className="blog-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, alignItems: "start" }}
          >
            {blogs.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </motion.div>

          {/* Empty state — shows when blogs array is empty */}
          {blogs.length === 0 && (
            <motion.div
              variants={fadeUp}
              style={{
                textAlign: "center", padding: "64px 24px",
                background: "var(--surface)", border: "1px dashed var(--border)",
                borderRadius: 16,
              }}
            >
              <FiBookOpen size={36} style={{ color: "var(--subtext)", marginBottom: 16 }} />
              <p style={{ color: "var(--subtext)", fontSize: "1rem", fontWeight: 500 }}>
                Articles coming soon — stay tuned!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .blog-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 560px) { .blog-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
