import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/education";

const fadeUp   = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger  = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };

export default function Education() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="education" style={{ background: "var(--surface2)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            MY ACADEMIC JOURNEY
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            <span>Education</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          {/* Timeline */}
          <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
            {/* Vertical line */}
            <div style={{
              position: "absolute", left: 20, top: 24, bottom: 24,
              width: 2, background: "var(--border)", borderRadius: 1,
            }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {education.map((item, idx) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  style={{ display: "flex", gap: 28, alignItems: "flex-start", paddingLeft: 0 }}
                >
                  {/* Dot */}
                  <div style={{
                    width: 42, height: 42, borderRadius: "50%", flexShrink: 0,
                    background: "var(--surface)", border: `2px solid var(--accent)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.2rem", position: "relative", zIndex: 1,
                    boxShadow: "0 0 0 4px var(--bg)",
                  }}>
                    {item.icon}
                  </div>

                  {/* Card */}
                  <div className="card" style={{ flex: 1, padding: "22px 26px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.35 }}>
                        {item.degree}
                      </h3>
                    </div>
                    <p style={{ color: "var(--accent)", fontSize: "0.88rem", fontWeight: 600, marginBottom: 10 }}>
                      {item.institution}
                    </p>
                    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                      <span style={{ fontSize: "0.82rem", color: "var(--subtext)", display: "flex", alignItems: "center", gap: 5 }}>
                        📅 {item.period}
                      </span>
                      <span style={{ fontSize: "0.82rem", color: "var(--subtext)", display: "flex", alignItems: "center", gap: 5 }}>
                        📈 CGPA: <strong style={{ color: "var(--text)" }}>{item.cgpa}</strong>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
