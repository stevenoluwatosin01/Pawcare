import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { services } from "../../data/services.js";
import { blogPosts } from "../../data/content.js";
import "./SearchOverlay.css";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const results = query.trim()
    ? [
        ...services
          .filter((s) => s.title.toLowerCase().includes(query.toLowerCase()))
          .map((s) => ({ type: "Service", label: s.title, to: `/services#${s.id}` })),
        ...blogPosts
          .filter((b) => b.title.toLowerCase().includes(query.toLowerCase()))
          .map((b) => ({ type: "Blog", label: b.title, to: `/blog/${b.id}` })),
      ]
    : [];

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="search-box glass"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="search-input-row">
              <FaSearch />
              <input
                autoFocus
                type="text"
                placeholder="Search services, articles, and more..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="search-close" onClick={handleClose} aria-label="Close search">
                <FaTimes />
              </button>
            </div>
            {results.length > 0 && (
              <ul className="search-results">
                {results.map((r, i) => (
                  <li key={i}>
                    <button
                      onClick={() => {
                        navigate(r.to);
                        handleClose();
                      }}
                    >
                      <span className="tag">{r.type}</span>
                      {r.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {query && results.length === 0 && <p className="search-empty">No matches for "{query}"</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
