import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import VitalPaw from "../ui/VitalPaw.jsx";
import "./PageHeader.css";

export default function PageHeader({ title, subtitle, crumb }) {
  return (
    <header className="page-header">
      <div className="page-header-bg" />
      <div className="container page-header-inner">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>{crumb || title}</span>
          </div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </motion.div>
      </div>
      <VitalPaw color="var(--color-primary)" />
    </header>
  );
}
