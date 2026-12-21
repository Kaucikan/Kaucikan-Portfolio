import { FOOTER_TECH_STACK, NAV_LINKS, SOCIAL_LINKS } from "../data/portfolioData";
import { CodeSlashIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="container">
        <div className="glass footer-glass reveal">
          <div className="footer-top">
            <div>
              <a href="#home" className="brand">
                <span className="brand-icon" aria-hidden="true">
                  <CodeSlashIcon size={16} />
                </span>
                <span>KAUCIKAN</span>
              </a>
              <p className="footer-brand-desc">
                Building reliable data pipelines and useful web applications.
              </p>
              <div className="hero-socials">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="GitHub"
                >
                  <GitHubIcon />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a href={SOCIAL_LINKS.email} className="social-btn" aria-label="Email">
                  <MailIcon size={15} />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col single-col">
              <h4>Tech Stack</h4>
              <ul>
                {FOOTER_TECH_STACK.map((tech) => (
                  <li key={tech}>
                    <a href="#skills">{tech}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; 2026 Kaucikan Gajendran</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
