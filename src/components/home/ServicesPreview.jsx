import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../../data/services.js";
import SectionHead from "../ui/SectionHead.jsx";
import Button from "../ui/Button.jsx";
import "./ServicesPreview.css";

export default function ServicesPreview() {
  const featured = services.slice(0, 6);
  return (
    <section className="section services-preview">
      <div className="container">
        <div className="services-head-row">
          <SectionHead
            eyebrow="What We Offer"
            title="Comprehensive care, from wellness to emergencies."
            text="Every service is delivered by licensed veterinary professionals using modern, well-maintained equipment."
          />
          <Button to="/services" variant="outline" icon={FaArrowRight}>All Services</Button>
        </div>

        <div className="grid grid-3">
          {featured.map((s, i) => (
            <motion.div
              key={s.id}
              className="service-card card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <div className="service-card-img">
                <img src={s.image} alt={s.title} loading="lazy" />
                <span className="service-icon"><s.icon /></span>
              </div>
              <div className="service-card-body">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="service-card-foot">
                  <span className="service-price">{s.price} <small>{s.unit}</small></span>
                  <Link to={`/services#${s.id}`} className="learn-more">Learn More <FaArrowRight /></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
