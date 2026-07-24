import { motion } from "framer-motion";
import { FaCalendarCheck, FaPlay } from "react-icons/fa";
import { GiPawPrint } from "react-icons/gi";
import Button from "../ui/Button.jsx";
import VitalPaw from "../ui/VitalPaw.jsx";
import "./Hero.css";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-blob blob-a" />
      <div className="hero-blob blob-b" />

      <div className="container hero-inner">
        <motion.div className="hero-copy" initial="hidden" animate="show">
          <motion.span className="eyebrow hero-eyebrow" variants={fadeUp} custom={0}>
            <GiPawPrint /> Est. 2010 · Springfield Veterinary District
          </motion.span>
          <motion.h1 variants={fadeUp} custom={1}>
            Whole-hearted care,<br /> for every heartbeat.
          </motion.h1>
          <motion.p className="hero-text" variants={fadeUp} custom={2}>
            PawCare is a full-service veterinary hospital and pet care center — from routine
            check-ups to emergency surgery, grooming, boarding, and adoption — all under one
            compassionate roof.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp} custom={3}>
            <Button to="/booking" variant="accent" icon={FaCalendarCheck}>Book an Appointment</Button>
            <Button to="/about" variant="ghost" icon={FaPlay}>Our Story</Button>
          </motion.div>
          <motion.div className="hero-trust" variants={fadeUp} custom={4}>
            <div className="trust-avatars">
              <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=100&auto=format&fit=crop" alt="" />
              <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=100&auto=format&fit=crop" alt="" />
              <img src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=100&auto=format&fit=crop" alt="" />
            </div>
            <p><strong>3,100+</strong> happy adoptions and counting</p>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=1000&auto=format&fit=crop"
              alt="Veterinarian examining a golden retriever"
            />
          </div>
          <div className="hero-card glass vitals-card">
            <span className="vitals-label">Next available slot</span>
            <span className="vitals-value">Today, 3:40 PM</span>
            <div className="vitals-pulse">
              <svg viewBox="0 0 100 30"><path d="M0 15 H30 L38 4 L48 26 L56 15 H100" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" /></svg>
            </div>
          </div>
          <div className="hero-card glass emergency-card">
            <span className="dot" /> 24/7 Emergency Care
          </div>
        </motion.div>
      </div>

      <VitalPaw color="var(--color-primary)" />
    </section>
  );
}
