import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaVenusMars, FaSyringe, FaBirthdayCake, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import Button from "../components/ui/Button.jsx";
import { pets, petCategories } from "../data/pets.js";
import "./Adoption.css";

export default function Adoption() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filtered = filter === "All" ? pets : pets.filter((p) => p.species === filter);

  return (
    <>
      <SEO title="Pet Adoption" description="Meet rescued pets ready for a loving home." />
      <PageHeader title="Pet Adoption" subtitle="Every one of these companions is health-screened, vaccinated where noted, and ready to meet you." />

      <section className="section adoption-page">
        <div className="container">
          <div className="filter-row">
            {petCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-chip ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  className="pet-card card"
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="pet-img">
                    <img src={p.image} alt={p.name} loading="lazy" />
                    {p.vaccinated && <span className="vax-badge"><FaSyringe /> Vaccinated</span>}
                  </div>
                  <div className="pet-body">
                    <div className="pet-title-row">
                      <h3>{p.name}</h3>
                      <span className="tag">{p.species}</span>
                    </div>
                    <span className="pet-breed">{p.breed}</span>
                    <div className="pet-meta">
                      <span><FaVenusMars /> {p.gender}</span>
                      <span><FaBirthdayCake /> {p.age}</span>
                    </div>
                    <p>{p.description}</p>
                    <Button
                      onClick={() => navigate("/contact", { state: { subject: `Adoption inquiry: ${p.name}` } })}
                      variant="primary"
                      size="sm"
                      icon={FaHeart}
                      className="pet-adopt-btn"
                    >
                      Adopt {p.name}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {filtered.length === 0 && <p className="empty-state">No pets found in this category right now — check back soon!</p>}
        </div>
      </section>
    </>
  );
}
