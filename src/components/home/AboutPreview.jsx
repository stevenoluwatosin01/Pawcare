import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import Button from "../ui/Button.jsx";
import SectionHead from "../ui/SectionHead.jsx";
import "./AboutPreview.css";

const points = [
  "18 licensed veterinarians & specialists on staff",
  "On-site laboratory, pharmacy, and imaging",
  "24/7 emergency and critical care unit",
  "Fear-free, low-stress handling certified team",
];

export default function AboutPreview() {
  return (
    <section className="section about-preview">
      <div className="container about-grid">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=900&auto=format&fit=crop" alt="Veterinary team caring for a dog" className="about-img-main" />
          <img src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=500&auto=format&fit=crop" alt="Vet examining a cat" className="about-img-float" />
          <div className="about-badge glass">
            <span>16</span>
            <small>Years of trusted care</small>
          </div>
        </motion.div>

        <div className="about-content">
          <SectionHead
            eyebrow="Who We Are"
            title="A hospital built around bedside manner, not just bedside monitors."
            text="Since 2010, PawCare has combined advanced diagnostics and surgical capability with the kind of patience and warmth you'd want for your own family. Every treatment plan starts with listening — to you, and to your pet."
          />
          <ul className="about-points">
            {points.map((p) => (
              <li key={p}><FaCheckCircle /> {p}</li>
            ))}
          </ul>
          <Button to="/about" variant="primary">More About Us</Button>
        </div>
      </div>
    </section>
  );
}
