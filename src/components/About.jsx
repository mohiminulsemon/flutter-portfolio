import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function useCounter(end, duration, decimals, active) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;
    const step = () => {
      frame++;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setCount(current);
      if (frame < totalFrames) requestAnimationFrame(step);
      else setCount(end);
    };
    requestAnimationFrame(step);
  }, [active, end, duration]);
  return decimals ? count.toFixed(decimals) : Math.floor(count);
}

const stats = [
  { value: 2,   suffix: "+", label: "Years Experience" },
  { value: 4,   suffix: "",  label: "Apps Shipped" },
  { value: 4.6, suffix: "★", label: "Avg Play Store Rating", decimals: 1 },
  { value: 3,   suffix: "",  label: "Payment Gateways" },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

function StatCard({ value, suffix, label, decimals, active }) {
  const count = useCounter(value, 2, decimals, active);
  return (
    <div className="stat-card">
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="about" style={{ background: "var(--surface2)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            GET TO KNOW ME
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            About <span>Me</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }} className="about-grid">
            {/* Left — Bio */}
            <motion.div variants={fadeUp}>
              <p style={{ color: "var(--subtext)", lineHeight: 1.8, fontSize: "0.97rem", marginBottom: 20 }}>
                I&apos;m a <strong style={{ color: "var(--text)" }}>Flutter Developer</strong> with 2+ years of professional experience
                building cross-platform mobile applications at{" "}
                <strong style={{ color: "var(--accent)" }}>Softify BD Ltd</strong>. I&apos;ve shipped
                4 production apps across industries — from business ERP and academic management
                to GPS vehicle tracking and ISP portals.
              </p>
              <p style={{ color: "var(--subtext)", lineHeight: 1.8, fontSize: "0.97rem", marginBottom: 20 }}>
                I hold a <strong style={{ color: "var(--text)" }}>BSc in Computer Science &amp; Engineering</strong> and bring a strong
                technical foundation across mobile, web, and AI-assisted development workflows.
                I&apos;m proficient in all major Flutter state management approaches —{" "}
                <strong style={{ color: "var(--text)" }}>BLoC, Provider, Riverpod, and GetX</strong> — and experienced with mobile
                payment gateway integrations including <strong style={{ color: "var(--text)" }}>bKash, Nagad, and SSL Commerz</strong>.
              </p>
              <p style={{ color: "var(--subtext)", lineHeight: 1.8, fontSize: "0.97rem" }}>
                Deeply interested in the intersection of mobile development and AI, with growing
                expertise in <strong style={{ color: "var(--text)" }}>agentic coding, vibe coding</strong>, and{" "}
                <strong style={{ color: "var(--text)" }}>AI-assisted development</strong>. I don&apos;t just write code — I ship products.
              </p>
            </motion.div>

            {/* Right — Stats */}
            <motion.div variants={fadeUp}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
                {stats.map((s, i) => (
                  <StatCard key={i} {...s} active={inView} />
                ))}
              </div>

              {/* Info rows */}
              {[
                { label: "Location",  value: "Narayanganj, Dhaka, Bangladesh" },
                { label: "Company",   value: "Softify BD Ltd" },
                { label: "Role",      value: "Flutter Developer" },
                { label: "Since",     value: "April 2024" },
                { label: "Email",     value: "mohiminulsemon80@gmail.com" },
              ].map((r) => (
                <div key={r.label} style={{
                  display: "flex", gap: 12, alignItems: "baseline",
                  padding: "10px 0", borderBottom: "1px solid var(--border)",
                }}>
                  <span style={{ minWidth: 80, fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{r.label}</span>
                  <span style={{ fontSize: "0.9rem", color: "var(--subtext)" }}>{r.value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
