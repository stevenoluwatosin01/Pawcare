import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import { testimonials } from "../data/content.js";
import "../components/home/TestimonialsSlider.css";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <>
      <SEO title="Testimonials" description="What pet owners say about PawCare." />
      <PageHeader title="Testimonials" subtitle="Real words from the families we've cared for." />

      <section className="section testimonials-page">
        <div className="container grid grid-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              className="testimonial-card wide"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <FaQuoteLeft className="quote-icon" />
              <div className="stars">{Array.from({ length: t.rating }).map((_, j) => <FaStar key={j} />)}</div>
              <p>{t.quote}</p>
              <div className="testimonial-person">
                <img src={t.image} alt={t.name} />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.pet}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
