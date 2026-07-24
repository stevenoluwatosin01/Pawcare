import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import { galleryImages, galleryCategories } from "../data/content.js";
import "./Gallery.css";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter);

  return (
    <>
      <SEO title="Gallery" description="Photos from inside PawCare Veterinary Hospital." />
      <PageHeader title="Gallery" subtitle="A visual tour of our hospital, patients, and happy endings." />

      <section className="section gallery-page">
        <div className="container">
          <div className="filter-row">
            {galleryCategories.map((cat) => (
              <button key={cat} className={`filter-chip ${filter === cat ? "active" : ""}`} onClick={() => setFilter(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            <AnimatePresence>
              {filtered.map((g) => (
                <motion.button
                  key={g.id}
                  className="gallery-tile"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightbox(g)}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" />
                  <span className="gallery-cat">{g.category}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button className="lightbox-close" aria-label="Close"><FaTimes /></button>
            <motion.img
              src={lightbox.src}
              alt={lightbox.alt}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
