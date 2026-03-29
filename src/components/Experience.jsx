import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

const appTags = ["Biznify", "Edufy", "ISP Digital", "MotoGPS"];
const techTags = ["Flutter", "Dart", "Firebase", "REST API", "Google Maps SDK", "bKash", "Nagad", "SSL Commerz", "Play Store Publishing"];

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            WHERE I&apos;VE WORKED
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Work <span>Experience</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          <motion.div variants={fadeUp} className="card" style={{ padding: "32px 36px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
                  Flutter Developer
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--accent)", fontWeight: 600, fontSize: "0.95rem" }}>
                  <FiBriefcase style={{ flexShrink: 0 }} />
                  Softify BD Ltd
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--subtext)", fontSize: "0.85rem" }}>
                  <FiCalendar /> April 2024 – Present
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--subtext)", fontSize: "0.85rem" }}>
                  <FiMapPin /> Narayanganj, Dhaka, Bangladesh
                </div>
                <span style={{
                  background: "rgba(74, 222, 128, 0.1)", color: "#4ade80",
                  border: "1px solid rgba(74, 222, 128, 0.3)",
                  borderRadius: 20, padding: "3px 12px", fontSize: "0.75rem", fontWeight: 600,
                }}>● Full-time</span>
              </div>
            </div>

            {/* Responsibilities */}
            <ul style={{ paddingLeft: 20, color: "var(--subtext)", fontSize: "0.92rem", lineHeight: 1.85, marginBottom: 24 }}>
              <li>Built and maintained 4 cross-platform Flutter apps deployed to the Google Play Store</li>
              <li>Integrated multiple payment gateways (bKash, Nagad, SSL Commerz) in production mobile apps</li>
              <li>Implemented state management using BLoC, Provider, Riverpod, and GetX across projects</li>
              <li>Integrated Firebase services: Authentication, Firestore, Cloud Messaging, and Storage</li>
              <li>Managed full Play Store deployment lifecycle including releases, updates, and store listing maintenance</li>
              <li>Collaborated with backend teams to design and consume RESTful APIs</li>
              <li>Leveraged AI-assisted and agentic coding workflows to accelerate development</li>
            </ul>

            {/* Apps row */}
            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--subtext)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                Apps Delivered
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {appTags.map((t) => (
                  <span key={t} style={{
                    background: "var(--accent-gradient)", color: "#fff",
                    borderRadius: 20, padding: "4px 16px",
                    fontSize: "0.8rem", fontWeight: 600,
                    boxShadow: "0 2px 10px var(--accent-glow)",
                    letterSpacing: "0.01em",
                  }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Tech chips */}
            <div>
              <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--subtext)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                Technologies Used
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {techTags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
