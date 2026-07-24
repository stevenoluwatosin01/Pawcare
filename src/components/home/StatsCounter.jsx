import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { stats } from "../../data/content.js";
import VitalPaw from "../ui/VitalPaw.jsx";
import "./StatsCounter.css";

export default function StatsCounter() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <>
      <VitalPaw color="var(--color-primary)" />
      <section className="stats-section" ref={ref}>
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.id} className="stat-item">
              <span className="stat-value">
                {inView ? <CountUp end={s.value} duration={2.2} separator="," /> : 0}
                {s.suffix}
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>
      <VitalPaw color="var(--color-primary)" flip />
    </>
  );
}
