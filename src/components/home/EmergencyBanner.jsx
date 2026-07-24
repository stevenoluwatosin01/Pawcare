import { FaAmbulance, FaPhoneAlt } from "react-icons/fa";
import "./EmergencyBanner.css";

export default function EmergencyBanner() {
  return (
    <div className="emergency-banner">
      <div className="container emergency-inner">
        <p><FaAmbulance /> 24/7 emergency care — trauma, poisoning, and critical cases seen immediately, no appointment needed.</p>
        <a href="tel:+15551234567" className="emergency-call"><FaPhoneAlt /> +1 (555) 123-4567</a>
      </div>
    </div>
  );
}
