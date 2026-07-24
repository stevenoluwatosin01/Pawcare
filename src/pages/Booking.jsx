import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaCalendarCheck, FaPaw } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import Button from "../components/ui/Button.jsx";
import { services } from "../data/services.js";
import { useBooking } from "../context/BookingContext.jsx";
import "./Booking.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  petName: "",
  petType: "Dog",
  breed: "",
  date: "",
  time: "",
  service: "",
  message: "",
};

export default function Booking() {
  const { prefill, completeBooking } = useBooking();
  const [form, setForm] = useState({ ...initialForm, service: prefill?.service || "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: "" }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email address.";
    if (!/^[\d+()\-.\s]{7,}$/.test(form.phone)) err.phone = "Enter a valid phone number.";
    if (!form.petName.trim()) err.petName = "Please enter your pet's name.";
    if (!form.date) err.date = "Please choose a preferred date.";
    if (!form.time) err.time = "Please choose a preferred time.";
    if (!form.service) err.service = "Please select a service.";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length === 0) {
      completeBooking(form);
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  return (
    <>
      <SEO title="Book an Appointment" description="Schedule a veterinary appointment online." />
      <PageHeader title="Book an Appointment" subtitle="Tell us about your pet and we'll confirm your visit within one business hour." />

      <section className="section booking-section">
        <div className="container booking-grid">
          <div className="booking-info">
            <h3>What to expect</h3>
            <ul className="booking-steps">
              <li><span>1</span> Submit your preferred date &amp; service.</li>
              <li><span>2</span> Our front desk confirms by phone or email.</li>
              <li><span>3</span> Arrive 10 minutes early with any past records.</li>
            </ul>
            <div className="booking-emergency">
              <FaPaw />
              <p>Pet in urgent distress? Skip the form and call our 24/7 emergency line at <strong>+1 (555) 123-4567</strong>.</p>
            </div>
          </div>

          <motion.form
            className="booking-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {submitted && (
              <div className="form-success"><FaCheckCircle /> Appointment request sent! We'll confirm shortly.</div>
            )}
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full Name *</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Jane Doe" />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone *</label>
                <input id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>
              <div className="field">
                <label htmlFor="petName">Pet Name *</label>
                <input id="petName" name="petName" value={form.petName} onChange={handleChange} placeholder="Biscuit" />
                {errors.petName && <span className="field-error">{errors.petName}</span>}
              </div>
              <div className="field">
                <label htmlFor="petType">Pet Type</label>
                <select id="petType" name="petType" value={form.petType} onChange={handleChange}>
                  <option>Dog</option>
                  <option>Cat</option>
                  <option>Rabbit</option>
                  <option>Bird</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="breed">Breed</label>
                <input id="breed" name="breed" value={form.breed} onChange={handleChange} placeholder="Golden Retriever" />
              </div>
              <div className="field">
                <label htmlFor="date">Preferred Date *</label>
                <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>
              <div className="field">
                <label htmlFor="time">Preferred Time *</label>
                <input id="time" name="time" type="time" value={form.time} onChange={handleChange} />
                {errors.time && <span className="field-error">{errors.time}</span>}
              </div>
              <div className="field field-full">
                <label htmlFor="service">Service *</label>
                <select id="service" name="service" value={form.service} onChange={handleChange}>
                  <option value="">Select a service...</option>
                  {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
                {errors.service && <span className="field-error">{errors.service}</span>}
              </div>
              <div className="field field-full">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Anything we should know before your visit?" />
              </div>
            </div>
            <Button type="submit" variant="primary" icon={FaCalendarCheck} className="booking-submit">
              Confirm Appointment Request
            </Button>
          </motion.form>
        </div>
      </section>
    </>
  );
}
