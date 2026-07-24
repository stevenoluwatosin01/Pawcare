import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCheck, FaCalendarCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import Button from "../components/ui/Button.jsx";
import { services } from "../data/services.js";
import { useBooking } from "../context/BookingContext.jsx";
import "../components/home/ServicesPreview.css";
import "./Services.css";

export default function Services() {
  const [active, setActive] = useState(null);
  const { startBooking } = useBooking();
  const navigate = useNavigate();

  const handleBook = (title) => {
    startBooking(title);
    navigate("/booking");
  };

  return (
    <>
      <SEO title="Services" description="Veterinary consultation, surgery, grooming, boarding, and more." />
      <PageHeader title="Our Services" subtitle="Comprehensive veterinary and pet-care services under one roof." />

      <section className="section services-page">
        <div className="container">
          <div className="grid grid-3">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                id={s.id}
                className="service-card card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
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
                    <button className="learn-more" onClick={() => setActive(s)}>
                      Learn More <FaCheck />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div
              className="modal-box glass"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActive(null)} aria-label="Close"><FaTimes /></button>
              <img src={active.image} alt={active.title} />
              <div className="modal-body">
                <span className="tag">{active.price} {active.unit}</span>
                <h3>{active.title}</h3>
                <p>{active.description}</p>
                <ul className="modal-list">
                  {active.details.map((d) => <li key={d}><FaCheck /> {d}</li>)}
                </ul>
                <Button onClick={() => handleBook(active.title)} variant="primary" icon={FaCalendarCheck}>
                  Book This Service
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
