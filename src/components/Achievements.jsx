import {
  AWARDS_LIST,
  CERTIFICATIONS,
  LEADERSHIP_LIST,
  STRENGTHS
} from "../data/portfolioData";
import { MedalIcon, TrophyIcon, UsersIcon } from "./Icons";

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Achievements &amp; Leadership</span>
            <h2 className="section-title">Recognition, Roles &amp; Credentials</h2>
          </div>
        </div>

        <div className="achievements-grid">
          <article className="glass-card ach-card reveal" style={{ "--stagger": "0ms" }}>
            <h3>
              <span className="ach-icon" aria-hidden="true">
                <TrophyIcon size={16} />
              </span>
              Awards &amp; Projects
            </h3>
            <ul className="ach-list">
              {AWARDS_LIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="glass-card ach-card reveal" style={{ "--stagger": "70ms" }}>
            <h3>
              <span className="ach-icon" aria-hidden="true">
                <MedalIcon />
              </span>
              Leadership &amp; Strengths
            </h3>
            <ul className="ach-list">
              {LEADERSHIP_LIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="strengths-wrap">
              <span className="strengths-label">Strengths</span>
              <div className="tag-row tag-row-plain">
                {STRENGTHS.map((strength) => (
                  <span key={strength} className="tag-pill">
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="glass-card ach-card reveal" style={{ "--stagger": "140ms" }}>
            <h3>
              <span className="ach-icon" aria-hidden="true">
                <UsersIcon />
              </span>
              Certifications
            </h3>
            <ul className="ach-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
