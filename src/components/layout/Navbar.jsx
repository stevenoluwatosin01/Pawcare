import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaSun, FaMoon, FaBars, FaTimes, FaChevronDown, FaSearch } from "react-icons/fa";
import { GiPawPrint } from "react-icons/gi";
import { useTheme } from "../../context/ThemeContext.jsx";
import { services } from "../../data/services.js";
import Button from "../ui/Button.jsx";
import SearchOverlay from "../common/SearchOverlay.jsx";
import "./Navbar.css";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", dropdown: true },
  { label: "Adoption", to: "/adoption" },
  { label: "Doctors", to: "/doctors" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-icon"><GiPawPrint /></span>
            <span className="brand-name">PawCare</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.to}
                  className="nav-dropdown"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <NavLink to={link.to} className="nav-link">
                    {link.label} <FaChevronDown className="chevron" />
                  </NavLink>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        className="dropdown-panel glass"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {services.slice(0, 8).map((s) => (
                          <Link key={s.id} to={`/services#${s.id}`} className="dropdown-item">
                            <s.icon />
                            <span>{s.title}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <FaSearch />
            </button>
            <button className="icon-btn" aria-label="Toggle dark mode" onClick={toggleTheme}>
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </button>
            <Button to="/booking" variant="accent" size="sm">Book Now</Button>
            <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="icon-btn close-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
              <FaTimes />
            </button>
            <div className="mobile-links">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className="mobile-link">
                  {link.label}
                </NavLink>
              ))}
              <Button to="/booking" variant="accent" className="mobile-cta">Book an Appointment</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
