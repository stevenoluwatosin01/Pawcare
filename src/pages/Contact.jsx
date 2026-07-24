import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaClock, FaAmbulance, FaCheckCircle } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import Button from "../components/ui/Button.jsx";
import FaqAccordion from "../components/common/FaqAccordion.jsx";
import { faqs } from "../data/content.js";
import "./Contact.css";

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  { day: "Emergency Care", time: "24 / 7" },
];

export default function Contact() {
  const location = useLocation();
  const prefillSubject = location.state?.subject || "";
  const [form, setForm] = useState({ name: "", email: "", subject: prefillSubject, message: "" });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email address.";
    if (!form.message.trim()) err.message = "Please add a short message.";
    setErrors(err);
    if (Object.keys(err).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch with PawCare Veterinary Hospital." />
      <PageHeader title="Contact Us" subtitle="Questions, adoption inquiries, or feedback — we'd love to hear from you." />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="contact-item">
              <FaMapMarkerAlt />
              <div><h4>Address</h4><p>128 Willowbrook Ave, Springfield</p></div>
            </div>
            <div className="contact-item">
              <FaPhoneAlt />
              <div><h4>Phone</h4><p>+1 (555) 123-4567</p></div>
            </div>
            <div className="contact-item">
              <FaEnvelope />
              <div><h4>Email</h4><p>hello@pawcare.example</p></div>
            </div>
            <div className="contact-item">
              <FaWhatsapp />
              <div><h4>WhatsApp</h4><p>+1 (555) 123-4567</p></div>
            </div>
            <div className="contact-item">
              <FaClock />
              <div>
                <h4>Business Hours</h4>
                <ul className="hours-list">
                  {hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}
                </ul>
              </div>
            </div>
            <div className="contact-item emergency">
              <FaAmbulance />
              <div><h4>Emergency Contact</h4><p>24/7 line: +1 (555) 999-0000</p></div>
            </div>
          </div>

          <motion.form
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {sent && <div className="form-success"><FaCheckCircle /> Message sent — we'll reply within one business day.</div>}
            <div className="field">
              <label htmlFor="c-name">Name *</label>
              <input id="c-name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="c-email">Email *</label>
              <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="field">
              <label htmlFor="c-subject">Subject</label>
              <input id="c-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" />
            </div>
            <div className="field">
              <label htmlFor="c-message">Message *</label>
              <textarea id="c-message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Write your message..." />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>
            <Button type="submit" variant="primary" className="booking-submit">Send Message</Button>
          </motion.form>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="PawCare location map"
          src="https://www.google.com/maps?q=Springfield&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section className="section faq-section">
        <div className="container">
          <SectionHead center eyebrow="Common Questions" title="Frequently Asked Questions" />
          <div className="faq-wrap">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
