import { motion } from "framer-motion";
import { FaHome, FaCalendarCheck } from "react-icons/fa";
import { GiPawPrint } from "react-icons/gi";
import SEO from "../components/common/SEO.jsx";
import Button from "../components/ui/Button.jsx";
import "./NotFound.css";

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="notfound">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="notfound-paw"><GiPawPrint /></span>
          <h1>404</h1>
          <h2>Looks like this trail went cold.</h2>
          <p>The page you're looking for may have been moved, renamed, or never existed. Let's get you back on track.</p>
          <div className="notfound-actions">
            <Button to="/" variant="primary" icon={FaHome}>Back to Home</Button>
            <Button to="/booking" variant="outline" icon={FaCalendarCheck}>Book an Appointment</Button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
