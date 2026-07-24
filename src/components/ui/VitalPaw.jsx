import "./VitalPaw.css";

/**
 * Signature brand motif: a heartbeat line that resolves into a paw print
 * at its peak. Used as a section divider throughout the site to tie the
 * "vital signs" language of veterinary medicine to the pet-care brand.
 */
export default function VitalPaw({ flip = false, color = "var(--color-primary)" }) {
  return (
    <div className={`vital-divider ${flip ? "flip" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1200 90" preserveAspectRatio="none">
        <path
          className="vital-line"
          d="M0 45 H180 L230 45 L260 12 L300 78 L330 45 L365 45"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g className="vital-paw" transform="translate(365, 20)">
          <ellipse cx="18" cy="26" rx="13" ry="11" />
          <ellipse cx="2" cy="8" rx="5" ry="6" />
          <ellipse cx="14" cy="2" rx="5" ry="6.5" />
          <ellipse cx="26" cy="2" rx="5" ry="6.5" />
          <ellipse cx="36" cy="9" rx="5" ry="6" />
        </g>
        <path
          className="vital-line"
          d="M420 45 H1200"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.35"
        />
      </svg>
    </div>
  );
}
