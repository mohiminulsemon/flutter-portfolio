import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const EMAILJS_SERVICE_ID  = "service_q32x64o";
const EMAILJS_TEMPLATE_ID = "template_9pj3jj3";
const EMAILJS_PUBLIC_KEY  = "pzo9S9jphsjeWF3PW";

const fadeUp  = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const contactInfo = [
  { icon: <FiMail />,    label: "Email",    value: "mohiminulsemon80@gmail.com",      href: "mailto:mohiminulsemon80@gmail.com" },
  { icon: <FiPhone />,   label: "Phone",    value: "+880 1533-655790",                href: "tel:+8801533655790" },
  { icon: <FiMapPin />,  label: "Location", value: "Narayanganj, Dhaka, Bangladesh",  href: null },
];

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: data.name, from_email: data.email, message: data.message },
        EMAILJS_PUBLIC_KEY,
      );
      toast.success("Message sent! I'll get back to you soon 🚀");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.p variants={fadeUp} style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.9rem", marginBottom: 6 }}>
            GET IN TOUCH
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Contact <span>Me</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="section-divider" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }} className="contact-grid">
            {/* Left — info */}
            <motion.div variants={fadeUp}>
              <p style={{ color: "var(--subtext)", lineHeight: 1.75, fontSize: "0.95rem", marginBottom: 32 }}>
                Have a project in mind or want to collaborate? Feel free to reach out —
                I&apos;m always open to discussing new opportunities.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
                {contactInfo.map((c) => (
                  <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                      background: "var(--surface2)", border: "1px solid var(--border)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--accent)", fontSize: "1.1rem",
                    }}>
                      {c.icon}
                    </div>
                    <div>
                      <p style={{ fontSize: "0.75rem", color: "var(--subtext)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>
                        {c.label}
                      </p>
                      {c.href ? (
                        <a href={c.href} style={{ color: "var(--text)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}
                          onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"}
                          onMouseLeave={(e) => e.currentTarget.style.color = "var(--text)"}
                        >{c.value}</a>
                      ) : (
                        <p style={{ color: "var(--text)", fontSize: "0.9rem", fontWeight: 500 }}>{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div style={{ display: "flex", gap: 12 }}>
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
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.93 }}
                    title={s.label}
                    style={{
                      width: 42, height: 42, borderRadius: 10,
                      background: "var(--surface2)", border: "1px solid var(--border)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--subtext)", textDecoration: "none", fontSize: "1.15rem",
                      transition: "color 0.2s, border-color 0.2s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--subtext)"; e.currentTarget.style.borderColor = "var(--border)"; }}
                  >{s.icon}</motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div variants={fadeUp} className="card" style={{ padding: "32px 36px" }}>
              <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--subtext)", display: "block", marginBottom: 6 }}>Your Name</label>
                  <input
                    className="form-input"
                    placeholder="Md. Example"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: 4 }}>{errors.name.message}</p>}
                </div>

                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--subtext)", display: "block", marginBottom: 6 }}>Email Address</label>
                  <input
                    className="form-input"
                    placeholder="example@email.com"
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                    })}
                  />
                  {errors.email && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: 4 }}>{errors.email.message}</p>}
                </div>

                <div>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--subtext)", display: "block", marginBottom: 6 }}>Message</label>
                  <textarea
                    className="form-input"
                    placeholder="Hi Mohiminul, I'd like to..."
                    rows={5}
                    style={{ resize: "vertical", minHeight: 120 }}
                    {...register("message", { required: "Message is required", minLength: { value: 10, message: "Message too short" } })}
                  />
                  {errors.message && <p style={{ color: "#f87171", fontSize: "0.78rem", marginTop: 4 }}>{errors.message.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="accent-btn"
                  style={{ justifyContent: "center", opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? "wait" : "pointer" }}
                >
                  <FiSend />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
