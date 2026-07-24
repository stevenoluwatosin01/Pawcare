import { Link } from "react-router-dom";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { GiPawPrint } from "react-icons/gi";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <Link to="/" className="brand">
            <span className="brand-icon"><GiPawPrint /></span>
            <span className="brand-name">PawCare</span>
          </Link>
          <p>
            A modern veterinary hospital and pet care center devoted to compassionate,
            evidence-based medicine for every companion animal.
          </p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/doctors">Our Doctors</Link></li>
            <li><Link to="/adoption">Pet Adoption</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/booking">Book Appointment</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services#consultation">Consultation</Link></li>
            <li><Link to="/services#surgery">Surgery</Link></li>
            <li><Link to="/grooming">Grooming</Link></li>
            <li><Link to="/services#boarding">Boarding</Link></li>
            <li><Link to="/services#emergency">Emergency Care</Link></li>
            <li><Link to="/services#dental">Dental Care</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><FaMapMarkerAlt /><span>128 Willowbrook Ave, Springfield</span></li>
            <li><FaPhoneAlt /><span>+1 (555) 123-4567</span></li>
            <li><FaEnvelope /><span>hello@pawcare.example</span></li>
            <li><FaClock /><span>Mon–Sat: 8am–8pm · Emergency 24/7</span></li>
          </ul>
        </div>

        <div className="footer-col newsletter-col">
          <h4>Newsletter</h4>
          <p>Pet-care tips and clinic news, once a month.</p>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="btn btn-primary btn-sm">Subscribe</button>
          </form>
          {sent && <p className="newsletter-success">Thanks — you're on the list! 🐾</p>}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} PawCare Veterinary Hospital. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
