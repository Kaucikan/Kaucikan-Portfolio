import { SERVICES } from "../data/portfolioData";
import {
  CloudIcon,
  DatabaseIcon,
  EyeIcon,
  LayersIcon,
  MonitorIcon,
  ServerIcon
} from "./Icons";

function renderServiceIcon(icon) {
  switch (icon) {
    case "database":
      return <DatabaseIcon size={20} />;
    case "monitor":
      return <MonitorIcon />;
    case "server":
      return <ServerIcon />;
    case "layers":
      return <LayersIcon />;
    case "cloud":
      return <CloudIcon />;
    case "eye":
      return <EyeIcon />;
    default:
      return null;
  }
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Services</span>
            <h2 className="section-title">What I Do</h2>
          </div>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <div
              key={service.title}
              className="glass-card service-card reveal"
              style={{ "--stagger": `${idx * 70}ms` }}
            >
              <div className="service-icon">{renderServiceIcon(service.icon)}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
