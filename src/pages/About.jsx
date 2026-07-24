import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaHandHoldingHeart, FaAward, FaCertificate } from "react-icons/fa";
import SEO from "../components/common/SEO.jsx";
import PageHeader from "../components/common/PageHeader.jsx";
import SectionHead from "../components/ui/SectionHead.jsx";
import { doctors } from "../data/doctors.js";
import "./About.css";

const values = [
  { icon: FaHandHoldingHeart, title: "Compassion First", text: "Every decision starts with what's kindest for the animal in front of us." },
  { icon: FaBullseye, title: "Clinical Excellence", text: "Evidence-based medicine, continuing education, and rigorous protocols." },
  { icon: FaEye, title: "Radical Transparency", text: "Clear pricing, honest prognoses, and shared decision-making with owners." },
];

const timeline = [
  { year: "2010", text: "PawCare opens as a two-room clinic with a single veterinarian and a dream." },
  { year: "2014", text: "First on-site surgical suite and laboratory open, ending referral wait times." },
  { year: "2017", text: "24/7 emergency and ICU ward launches, staffed year-round." },
  { year: "2020", text: "Adoption program formalises, placing over 1,000 rescues in its first year." },
  { year: "2023", text: "Facility triples in size; boarding suites and grooming spa open." },
  { year: "2026", text: "18 specialists on staff, treating over 24,000 pets to date." },
];

const certifications = [
  { icon: FaCertificate, label: "AAHA Accredited Hospital" },
  { icon: FaAward, label: "Fear Free Certified Practice" },
  { icon: FaCertificate, label: "Low-Stress Handling Silver" },
  { icon: FaAward, label: "Community Care Award 2024" },
];

export default function About() {
  return (
    <>
      <SEO title="About Us" description="PawCare's story, mission, values, and veterinary team." />
      <PageHeader title="About PawCare" subtitle="Sixteen years of whole-hearted, evidence-based veterinary care." />

      <section className="section about-story">
        <div className="container about-story-grid">
          <motion.img
            src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=900&auto=format&fit=crop"
            alt="Veterinary team in the clinic"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <div>
            <SectionHead
              eyebrow="Our Story"
              title="Started in a two-room clinic. Built for the long haul."
              text="PawCare began in 2010 when Dr. Amara Chen and two colleagues opened a small clinic with a simple belief: veterinary care should feel as attentive as human medicine, without the cold efficiency. Word spread through the neighbourhood, then the city. Today we're a full hospital — but the bedside manner hasn't changed."
            />
            <div className="mission-vision">
              <div className="mv-card">
                <FaBullseye />
                <h4>Mission</h4>
                <p>Deliver accessible, compassionate, and clinically excellent care to every companion animal in our community.</p>
              </div>
              <div className="mv-card">
                <FaEye />
                <h4>Vision</h4>
                <p>A future where no pet owner has to choose between quality care and a hospital that feels like home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionHead center eyebrow="Core Values" title="What guides every appointment." />
          <div className="grid grid-3">
            {values.map((v) => (
              <div key={v.title} className="value-card card">
                <span className="value-icon"><v.icon /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section timeline-section">
        <div className="container">
          <SectionHead center eyebrow="Our Journey" title="Sixteen years, one mission." />
          <div className="timeline">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                className="timeline-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <span className="timeline-year">{t.year}</span>
                <p>{t.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <SectionHead center eyebrow="Meet The Team" title="The people behind every treatment plan." />
          <div className="grid grid-3">
            {doctors.map((d) => (
              <div key={d.id} className="team-card card">
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="team-card-body">
                  <h3>{d.name}</h3>
                  <span>{d.position}</span>
                  <p>{d.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section certs-section">
        <div className="container">
          <SectionHead center eyebrow="Recognition" title="Certificates & Awards" />
          <div className="grid grid-4">
            {certifications.map((c) => (
              <div key={c.label} className="cert-card">
                <c.icon />
                <p>{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
