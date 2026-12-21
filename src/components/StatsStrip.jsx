import { STATS } from "../data/portfolioData";
import {
  BriefcaseIcon,
  CodeSlashIcon,
  DatabaseIcon,
  GraduationIcon,
  ImageIcon
} from "./Icons";

function renderStatIcon(icon) {
  switch (icon) {
    case "graduation":
      return <GraduationIcon />;
    case "code":
      return <CodeSlashIcon size={18} />;
    case "briefcase":
      return <BriefcaseIcon />;
    case "database":
      return <DatabaseIcon size={18} />;
    case "image":
      return <ImageIcon />;
    default:
      return null;
  }
}

export default function StatsStrip() {
  return (
    <section className="section section-compact-top">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat) => (
            <div key={stat.id} className="glass-card stat-card reveal">
              <div className="stat-icon">{renderStatIcon(stat.icon)}</div>
              <div>
                <div className="stat-val">{stat.value}</div>
                <div className="stat-name">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
