import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FiExternalLink } from "react-icons/fi";
import { SiGoogleplay } from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { projects } from "../data/projects";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.13 } } };

function ProjectCard({ project }) {
  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      scale={1.015}
      transitionSpeed={600}
      glareEnable={false}
      style={{ height: "100%" }}
    >
      <motion.div
        variants={fadeUp}
        className="card"
        style={{ padding: "28px 28px 24px", height: "100%", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}
      >
        {/* Color accent top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: project.color, borderRadius: "12px 12px 0 0" }} />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{project.name}</h3>
            <span className="tag" style={{ color: project.color, borderColor: project.color + "44", background: project.color + "11" }}>
              {project.category}
            </span>
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: "0.88rem", color: "var(--subtext)", lineHeight: 1.75, flexGrow: 1, marginBottom: 20 }}>
          {project.description}
        </p>

        {/* Tech chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        {/* Play Store button */}
        <a
          href={project.playStore}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: project.color, color: "#fff",
            borderRadius: 8, padding: "10px 18px",
            fontSize: "0.85rem", fontWeight: 600, textDecoration: "none",
            transition: "opacity 0.2s, transform 0.2s",
            alignSelf: "flex-start",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          <SiGoogleplay /> Play Store <FiExternalLink />
        </a>
      </motion.div>
    </Tilt>
  );
}

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            WHAT I&apos;VE BUILT
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Featured <span>Projects</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          {/* Desktop grid */}
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          {/* Mobile swiper */}
          <div className="projects-swiper">
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={1}
              style={{ paddingBottom: 40 }}
            >
              {projects.map((p) => (
                <SwiperSlide key={p.id}>
                  <ProjectCard project={p} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .projects-grid { display: none !important; } .projects-swiper { display: block; } }
        @media (min-width: 769px) { .projects-swiper { display: none; } }
      `}</style>
    </section>
  );
}
