import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaCalendarCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import Button from "../components/ui/Button.jsx";
import { useBooking } from "../context/BookingContext.jsx";
import "./Grooming.css";

const packages = [
  {
    name: "Fresh & Fluffy",
    price: "$40",
    features: ["Bath & blow-dry", "Nail trim", "Ear cleaning", "Brush-out"],
    highlight: false,
  },
  {
    name: "Signature Spa",
    price: "$65",
    features: ["Everything in Fresh & Fluffy", "Breed-specific styling", "De-shedding treatment", "Paw balm & cologne"],
    highlight: true,
  },
  {
    name: "Full Groom Deluxe",
    price: "$90",
    features: ["Everything in Signature Spa", "Teeth brushing", "Medicated shampoo", "Bandana or bow finish"],
    highlight: false,
  },
];

const beforeAfter = [
  { before: "https://images.unsplash.com/photo-1616190264687-b7ebf3a3159d?q=80&w=500&auto=format&fit=crop", after: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=500&auto=format&fit=crop", name: "Rocket" },
  { before: "https://images.unsplash.com/photo-1518155317743-a8ff43ea6a5f?q=80&w=500&auto=format&fit=crop", after: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=500&auto=format&fit=crop", name: "Luna" },
  { before: "https://images.unsplash.com/photo-1583512603806-077998240c7a?q=80&w=500&auto=format&fit=crop", after: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=500&auto=format&fit=crop", name: "Bruno" },
];

export default function Grooming() {
  const [reveal, setReveal] = useState({});
  const { startBooking } = useBooking();
  const navigate = useNavigate();

  const handleBook = (pkg) => {
    startBooking(`Grooming — ${pkg}`);
    navigate("/booking");
  };

  return (
    <>
      <SEO title="Pet Grooming" description="Grooming packages, before & after gallery, and pricing." />
      <PageHeader title="Pet Grooming" subtitle="Calm, breed-aware grooming that leaves coats healthy and pets relaxed." />

      <section className="section grooming-packages">
        <div className="container">
          <SectionHead center eyebrow="Grooming Packages" title="Choose the level of pampering." />
          <div className="grid grid-3">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`pkg-card ${pkg.highlight ? "highlight" : ""}`}>
                {pkg.highlight && <span className="pkg-badge">Most Popular</span>}
                <h3>{pkg.name}</h3>
                <div className="pkg-price">{pkg.price}<small>/ session</small></div>
                <ul>
                  {pkg.features.map((f) => <li key={f}><FaCheck /> {f}</li>)}
                </ul>
                <Button onClick={() => handleBook(pkg.name)} variant={pkg.highlight ? "accent" : "outline"} icon={FaCalendarCheck} className="pkg-btn">
                  Book This Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section before-after-section">
        <div className="container">
          <SectionHead center eyebrow="Real Results" title="Before & after — hover to reveal." />
          <div className="grid grid-3">
            {beforeAfter.map((b, i) => (
              <motion.div
                key={b.name}
                className="ba-card"
                onMouseEnter={() => setReveal((r) => ({ ...r, [i]: true }))}
                onMouseLeave={() => setReveal((r) => ({ ...r, [i]: false }))}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <img src={b.before} alt={`${b.name} before grooming`} />
                <img src={b.after} alt={`${b.name} after grooming`} className={`ba-after ${reveal[i] ? "show" : ""}`} />
                <span className="ba-label">{b.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section grooming-cta">
        <div className="container grooming-cta-inner">
          <div>
            <h2>Ready to book Fido's next spa day?</h2>
            <p>Appointments available Monday through Saturday.</p>
          </div>
          <Button to="/booking" variant="primary" icon={FaCalendarCheck}>Book Grooming</Button>
        </div>
      </section>
    </>
  );
}
