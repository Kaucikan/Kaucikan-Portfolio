import { ABOUT_BULLETS, EDUCATION, SOCIAL_LINKS } from "../data/portfolioData";
import { ClockIcon, LocationIcon, MailIcon, TrophyIcon, UserIcon } from "./Icons";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="glass-card about-visual reveal" style={{ "--stagger": "0ms" }}>
            <svg
              className="iso-cube-svg"
              width="180"
              height="180"
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="90"
                cy="146"
                rx="64"
                ry="14"
                fill="rgba(22, 163, 74, 0.1)"
                stroke="rgba(37, 99, 235, 0.35)"
                strokeWidth="1.5"
              />
              <g>
                <polygon
                  points="90,26 146,56 90,86 34,56"
                  fill="rgba(22, 163, 74, 0.16)"
                  stroke="#16a34a"
                  strokeWidth="2"
                />
                <polygon
                  points="34,56 90,86 90,140 34,110"
                  fill="rgba(255, 255, 255, 0.86)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <polygon
                  points="146,56 90,86 90,140 146,110"
                  fill="rgba(37, 99, 235, 0.1)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <circle cx="90" cy="56" r="10" fill="#16a34a" />
                <circle cx="62" cy="96" r="5.5" fill="#2563eb" />
                <circle cx="118" cy="96" r="5.5" fill="#0284c7" />
              </g>
            </svg>
          </div>

          <div className="glass-card about-copy reveal" style={{ "--stagger": "70ms" }}>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">Connecting Data, Software and Business</h2>
            <p>
              I&apos;m pursuing a B.Tech in Computer Science and Business Systems at Er. Perumal
              Manimekalai College of Engineering, Hosur. My work covers data engineering,
              incremental data processing, data integration with Stitch, Power BI reporting and
              full-stack development. I have also interned in IT and Azure roles at Titan Company
              Limited.
            </p>
            <ul className="about-bullets">
              {ABOUT_BULLETS.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="glass-card about-info reveal" style={{ "--stagger": "140ms" }}>
            <div className="info-rows">
              <div className="info-row">
                <span className="info-key">
                  <UserIcon />
                  Name:
                </span>
                <span className="info-val">Kaucikan Gajendran</span>
              </div>
              <div className="info-row">
                <span className="info-key">
                  <MailIcon size={14} />
                  Email:
                </span>
                <a href={SOCIAL_LINKS.email} className="info-val">
                  {SOCIAL_LINKS.emailDisplay}
                </a>
              </div>
              <div className="info-row">
                <span className="info-key">
                  <LocationIcon size={14} />
                  Location:
                </span>
                <span className="info-val">Hosur, Tamil Nadu</span>
              </div>
              <div className="info-row">
                <span className="info-key">
                  <ClockIcon size={14} />
                  Status:
                </span>
                <span className="info-val status-green">Open to opportunities</span>
              </div>
            </div>

            <div className="edu-box">
              <span className="edu-label">Education</span>
              {EDUCATION.map((entry) => (
                <div key={entry.title} className="edu-entry">
                  <div>
                    <div className="edu-title">{entry.title}</div>
                    <div className="edu-sub">{entry.sub}</div>
                  </div>
                  <div className="edu-meta">{entry.meta}</div>
                </div>
              ))}
            </div>

            <div className="exp-banner">
              <span>
                1st Prize, Technical
                <br />
                Project Expo
              </span>
              <div className="exp-rocket" aria-hidden="true">
                <TrophyIcon size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
