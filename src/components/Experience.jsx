import { EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Experience</span>
            <h2 className="section-title">Internships</h2>
          </div>
        </div>

        <div className="experience-grid">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={`${exp.role}-${exp.period}`}
              className="glass-card exp-card reveal"
              style={{ "--stagger": `${idx * 70}ms` }}
            >
              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              <p className="exp-desc">{exp.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
