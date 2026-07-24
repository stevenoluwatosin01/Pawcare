import { motion } from "framer-motion";
import { GiStethoscope, GiPawHeart } from "react-icons/gi";
import { FaClock, FaAward } from "react-icons/fa";
import SectionHead from "../ui/SectionHead.jsx";
import "./WhyChooseUs.css";

const reasons = [
  { icon: GiStethoscope, title: "Board-Certified Experts", text: "Every specialist is fellowship-trained in their field, from surgery to internal medicine." },
  { icon: FaClock, title: "24/7 Availability", text: "Our emergency line and ICU never close — critical care is always minutes away." },
  { icon: GiPawHeart, title: "Fear-Free Handling", text: "Low-stress techniques keep visits calm for anxious pets and their owners alike." },
  { icon: FaAward, title: "Accredited Facility", text: "Certified by the national veterinary hospital accreditation board since 2015." },
];

export default function WhyChooseUs() {
  return (
    <section className="section why-us">
      <div className="container">
        <SectionHead center eyebrow="Why PawCare" title="Care that earns trust, one visit at a time." />
        <div className="grid grid-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className="reason-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="reason-icon"><r.icon /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
