import { PROJECTS } from "../data/portfolioData";

function ProjectPreview({ type }) {
  if (type === "etl") {
    return (
      <svg width="100%" height="60" viewBox="0 0 220 60" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="46" height="32" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.18)" />
        <rect x="86" y="14" width="46" height="32" rx="6" fill="rgba(22,163,74,0.14)" stroke="#16a34a" />
        <rect x="164" y="14" width="46" height="32" rx="6" fill="rgba(37,99,235,0.1)" stroke="#2563eb" />
        <path
          d="M56 30h28M134 30h28"
          stroke="#16a34a"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="31" cy="30" r="5" fill="#0f172a" />
        <circle cx="109" cy="30" r="5" fill="#16a34a" />
        <circle cx="187" cy="30" r="5" fill="#2563eb" />
      </svg>
    );
  }

  if (type === "cv") {
    return (
      <svg width="100%" height="60" viewBox="0 0 220 60" fill="none" aria-hidden="true">
        <rect x="12" y="8" width="120" height="44" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.16)" />
        <circle
          cx="72"
          cy="30"
          r="14"
          stroke="#2563eb"
          strokeWidth="1.9"
          strokeDasharray="4 3"
        />
        <circle cx="72" cy="30" r="5" fill="#16a34a" />
        <rect x="142" y="10" width="66" height="18" rx="5" fill="rgba(37,99,235,0.12)" stroke="#2563eb" />
        <rect x="142" y="34" width="66" height="16" rx="5" fill="rgba(22,163,74,0.1)" stroke="#16a34a" />
      </svg>
    );
  }

  return (
    <svg width="100%" height="60" viewBox="0 0 220 60" fill="none" aria-hidden="true">
      <rect x="12" y="8" width="196" height="44" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.16)" />
      <rect
        x="24"
        y="16"
        width="38"
        height="28"
        rx="4"
        fill="rgba(22,163,74,0.14)"
        stroke="#16a34a"
        strokeWidth="1.5"
      />
      <path
        d="M36 30l5 5 10-10"
        stroke="#16a34a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="74" y="18" width="118" height="7" rx="3.5" fill="#0f172a" />
      <rect x="74" y="32" width="84" height="6" rx="3" fill="rgba(37,99,235,0.45)" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Featured Projects</span>
            <h2 className="section-title">Some Things I&apos;ve Built</h2>
          </div>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="glass-card project-card reveal"
              style={{ "--stagger": `${idx * 70}ms` }}
            >
              <div>
                <div className="project-brand">{project.brand}</div>
                <h3>{project.title}</h3>
                <div className="project-preview-box">
                  <ProjectPreview type={project.previewType} />
                </div>
                <ul className="project-points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
