import { motion } from "framer-motion";
import { FaCalendarCheck, FaPhoneAlt } from "react-icons/fa";
import Button from "../ui/Button.jsx";
import "./CtaBanner.css";

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container cta-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready when your pet needs us — and when they don't.</h2>
          <p>Book a wellness visit today, or reach our care line anytime for guidance.</p>
        </motion.div>
        <div className="cta-actions">
          <Button to="/booking" variant="accent" icon={FaCalendarCheck}>Book an Appointment</Button>
          <Button href="tel:+15551234567" variant="ghost" icon={FaPhoneAlt}>Call the Clinic</Button>
        </div>
      </div>
    </section>
  );
}
