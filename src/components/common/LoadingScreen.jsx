import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LoadingScreen.css";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <svg viewBox="0 0 120 60" className="loading-pulse">
            <path
              d="M0 30 H35 L45 8 L58 52 L68 30 L78 30 L86 16 L94 30 H120"
              fill="none"
              stroke="var(--color-white)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="loading-path"
            />
          </svg>
          <span className="loading-label">PawCare</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
