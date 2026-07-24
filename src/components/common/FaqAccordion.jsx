import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import "./FaqAccordion.css";

export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-accordion">
      {items.map((item, i) => (
        <div key={item.q} className="faq-item">
          <button className="faq-question" onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{item.q}</span>
            <FaChevronDown className={`faq-chevron ${open === i ? "open" : ""}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                className="faq-answer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p>{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
