import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiFlutter, SiDart, SiFirebase, SiGooglemaps, SiGoogleplay,
  SiNodedotjs, SiExpress, SiReact, SiJavascript, SiHtml5, SiCss,
  SiMongodb, SiGit, SiGithub, SiAndroidstudio, SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi, TbBrain, TbCode, TbRobot, TbBell } from "react-icons/tb";
import { MdPayment } from "react-icons/md";

const ICON_MAP = {
  SiFlutter: <SiFlutter />, SiDart: <SiDart />, SiFirebase: <SiFirebase />,
  SiGooglemaps: <SiGooglemaps />, TbApi: <TbApi />, MdNotifications: <TbBell />,
  SiGoogleplay: <SiGoogleplay />, MdPayment: <MdPayment />,
  SiNodedotjs: <SiNodedotjs />, SiExpress: <SiExpress />, SiReact: <SiReact />,
  SiJavascript: <SiJavascript />, SiHtml5: <SiHtml5 />, SiCss3: <SiCss />,
  SiMongodb: <SiMongodb />, TbBrain: <TbBrain />, TbCode: <TbCode />, TbRobot: <TbRobot />,
  SiGit: <SiGit />, SiGithub: <SiGithub />, SiVisualstudiocode: <VscVscode />,
  SiAndroidstudio: <SiAndroidstudio />, SiPostman: <SiPostman />,
};

const LEVEL_LABEL = { 5: "Core", 4: "Advanced", 3: "Proficient", 2: "Familiar" };

const GROUPS = [
  {
    id: "flutter",
    category: "Flutter & Mobile",
    emoji: "📱",
    color: "#38BDF8",
    skills: [
      { name: "Flutter",           icon: "SiFlutter",     level: 5 },
      { name: "Dart",              icon: "SiDart",         level: 5 },
      { name: "BLoC",              icon: "SiFlutter",     level: 5 },
      { name: "Provider",          icon: "SiFlutter",     level: 4 },
      { name: "Riverpod",          icon: "SiFlutter",     level: 4 },
      { name: "GetX",              icon: "SiFlutter",     level: 4 },
      { name: "Firebase",          icon: "SiFirebase",    level: 4 },
      { name: "Google Maps SDK",   icon: "SiGooglemaps",  level: 4 },
      { name: "REST APIs",         icon: "TbApi",          level: 5 },
      { name: "Push Notifications",icon: "MdNotifications",level: 4 },
      { name: "Play Store Deploy", icon: "SiGoogleplay",  level: 4 },
    ],
  },
  {
    id: "payment",
    category: "Payment Gateways",
    emoji: "💳",
    color: "#34D399",
    skills: [
      { name: "bKash",       icon: "MdPayment", level: 4 },
      { name: "Nagad",       icon: "MdPayment", level: 4 },
      { name: "SSL Commerz", icon: "MdPayment", level: 4 },
    ],
  },
  {
    id: "web",
    category: "Web Technologies",
    emoji: "🌐",
    color: "#A78BFA",
    skills: [
      { name: "Node.js",     icon: "SiNodedotjs",  level: 3 },
      { name: "Express.js",  icon: "SiExpress",    level: 3 },
      { name: "React.js",    icon: "SiReact",      level: 3 },
      { name: "JavaScript",  icon: "SiJavascript", level: 4 },
      { name: "HTML5",       icon: "SiHtml5",      level: 4 },
      { name: "CSS3",        icon: "SiCss3",       level: 4 },
      { name: "MongoDB",     icon: "SiMongodb",    level: 3 },
    ],
  },
  {
    id: "ai",
    category: "AI & Modern Dev",
    emoji: "🤖",
    color: "#FB923C",
    skills: [
      { name: "Agentic Coding",  icon: "TbBrain", level: 4 },
      { name: "Vibe Coding",     icon: "TbCode",  level: 4 },
      { name: "AI-Assisted Dev", icon: "TbRobot", level: 4 },
    ],
  },
  {
    id: "tools",
    category: "Tools & DevOps",
    emoji: "🛠️",
    color: "#94A3B8",
    skills: [
      { name: "Git",            icon: "SiGit",             level: 4 },
      { name: "GitHub",         icon: "SiGithub",          level: 4 },
      { name: "VS Code",        icon: "SiVisualstudiocode", level: 5 },
      { name: "Android Studio", icon: "SiAndroidstudio",   level: 4 },
      { name: "Postman",        icon: "SiPostman",         level: 4 },
    ],
  },
];

// ── Dot indicator ─────────────────────────────────────────────────────────────
function Dots({ level, color }) {
  return (
    <span style={{ display: "flex", gap: 3, alignItems: "center", flexShrink: 0 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          style={{
            width: 5, height: 5, borderRadius: "50%", display: "inline-block",
            background: i <= level ? color : "var(--border)",
            transition: "background 0.3s",
          }}
        />
      ))}
    </span>
  );
}

// ── Single skill row inside a card ────────────────────────────────────────────
const rowVariants = {
  hidden: { opacity: 0, x: -10 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

function SkillRow({ skill, color }) {
  const icon = ICON_MAP[skill.icon];
  return (
    <motion.div
      variants={rowVariants}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "7px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {icon && (
          <span style={{ fontSize: "0.88rem", color, flexShrink: 0, lineHeight: 1 }}>{icon}</span>
        )}
        <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)" }}>
          {skill.name}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{
          fontSize: "0.68rem", fontWeight: 700, color,
          letterSpacing: "0.06em", textTransform: "uppercase",
        }}>
          {LEVEL_LABEL[skill.level]}
        </span>
        <Dots level={skill.level} color={color} />
      </div>
    </motion.div>
  );
}

// ── Category card ─────────────────────────────────────────────────────────────
const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const rowStagger = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };

function SkillCard({ group, inView }) {
  return (
    <motion.div
      variants={cardVariants}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "var(--card-shadow)",
        height: "100%",
        display: "flex", flexDirection: "column",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.25s",
      }}
      whileHover={{
        borderColor: group.color + "88",
        boxShadow: `0 12px 40px ${group.color}22`,
        translateY: -3,
      }}
    >
      {/* Header band */}
      <div style={{
        padding: "14px 20px",
        background: `linear-gradient(135deg, ${group.color}12 0%, ${group.color}06 100%)`,
        borderBottom: `1px solid ${group.color}28`,
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
          background: `${group.color}1A`,
          border: `1.5px solid ${group.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.15rem",
        }}>
          {group.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", lineHeight: 1.25, marginBottom: 2 }}>
            {group.category}
          </h3>
          <span style={{ fontSize: "0.7rem", fontWeight: 600, color: group.color, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            {group.skills.length} skills
          </span>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: group.color, flexShrink: 0 }} />
      </div>

      {/* Skills list */}
      <div style={{ padding: "2px 20px 10px", flex: 1 }}>
        <motion.div
          variants={rowStagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {group.skills.map((s) => (
            <SkillRow key={s.name} skill={s} color={group.color} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export default function Skills() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="skills" style={{ background: "var(--surface2)" }}>
      <div className="section-container">
        <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "show" : "hidden"}>
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            WHAT I WORK WITH
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Skills &amp; <span>Technologies</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          {/* Grid */}
          <motion.div
            variants={stagger}
            className="skills-grid"
            style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr 1fr", gap: 20, alignItems: "start" }}
          >
            {/* Flutter takes full left column (tall card) */}
            <div style={{ gridRow: "span 2" }}>
              <SkillCard group={GROUPS[0]} inView={inView} />
            </div>

            {/* Payment Gateways */}
            <SkillCard group={GROUPS[1]} inView={inView} />

            {/* Tools */}
            <SkillCard group={GROUPS[4]} inView={inView} />

            {/* Web Technologies */}
            <SkillCard group={GROUPS[2]} inView={inView} />

            {/* AI & Modern Dev */}
            <SkillCard group={GROUPS[3]} inView={inView} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .skills-grid { grid-template-columns: 1fr 1fr !important; }
          .skills-grid > div:first-child { grid-row: auto !important; }
        }
        @media (max-width: 560px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
