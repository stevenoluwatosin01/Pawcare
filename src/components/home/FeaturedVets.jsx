import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaArrowRight } from "react-icons/fa";
import { doctors } from "../../data/doctors.js";
import SectionHead from "../ui/SectionHead.jsx";
import Button from "../ui/Button.jsx";
import "./FeaturedVets.css";

const socialIcons = { facebook: FaFacebookF, twitter: FaTwitter, linkedin: FaLinkedinIn, instagram: FaInstagram };

export default function FeaturedVets() {
  const featured = doctors.slice(0, 4);
  return (
    <section className="section featured-vets">
      <div className="container">
        <SectionHead center eyebrow="Meet The Team" title="Veterinarians who treat every visit like family." />
        <div className="grid grid-4">
          {featured.map((d, i) => (
            <motion.div
              key={d.id}
              className="vet-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="vet-photo">
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="vet-social">
                  {Object.entries(d.social).map(([key, url]) => {
                    const Icon = socialIcons[key];
                    return (
                      <a key={key} href={url} aria-label={key}><Icon /></a>
                    );
                  })}
                </div>
              </div>
              <h3>{d.name}</h3>
              <span className="vet-position">{d.position}</span>
              <span className="tag">{d.experience} experience</span>
            </motion.div>
          ))}
        </div>
        <div className="vets-cta">
          <Button to="/doctors" variant="outline" icon={FaArrowRight}>Meet The Full Team</Button>
        </div>
      </div>
    </section>
  );
}
