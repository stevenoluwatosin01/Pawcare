import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import { doctors } from "../data/doctors.js";
import "./Doctors.css";

const socialIcons = { facebook: FaFacebookF, twitter: FaTwitter, linkedin: FaLinkedinIn, instagram: FaInstagram };

export default function Doctors() {
  return (
    <>
      <SEO title="Our Doctors" description="Meet PawCare's licensed veterinarians and specialists." />
      <PageHeader title="Our Veterinary Doctors" subtitle="Eighteen specialists, one shared standard of care." />

      <section className="section doctors-page">
        <div className="container">
          <div className="grid grid-3">
            {doctors.map((d, i) => (
              <motion.div
                key={d.id}
                className="doctor-card card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              >
                <div className="doctor-photo">
                  <img src={d.image} alt={d.name} loading="lazy" />
                </div>
                <div className="doctor-body">
                  <h3>{d.name}</h3>
                  <span className="doctor-position">{d.position}</span>
                  <div className="doctor-meta">
                    <span className="tag">{d.experience}</span>
                    <span className="tag">{d.specialty}</span>
                  </div>
                  <p>{d.bio}</p>
                  <div className="doctor-social">
                    {Object.entries(d.social).map(([key, url]) => {
                      const Icon = socialIcons[key];
                      return <a key={key} href={url} aria-label={key}><Icon /></a>;
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
