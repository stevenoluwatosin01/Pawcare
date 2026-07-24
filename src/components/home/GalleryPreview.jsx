import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { galleryImages } from "../../data/content.js";
import SectionHead from "../ui/SectionHead.jsx";
import Button from "../ui/Button.jsx";
import "./GalleryPreview.css";

export default function GalleryPreview() {
  const shots = galleryImages.slice(0, 6);
  return (
    <section className="section gallery-preview">
      <div className="container">
        <div className="services-head-row">
          <SectionHead eyebrow="Inside PawCare" title="A look around the hospital." />
          <Button to="/gallery" variant="outline" icon={FaArrowRight}>Full Gallery</Button>
        </div>
        <div className="gallery-masonry">
          {shots.map((g, i) => (
            <motion.div
              key={g.id}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span className="gallery-cat">{g.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
