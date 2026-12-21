import { SOCIAL_LINKS } from "../data/portfolioData";
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon
} from "./Icons";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-panel glass">
          <div className="hero-left">
            <div className="role-pill">
              <span className="role-dot" />
              <span>Data Engineering &amp; Full Stack Developer</span>
            </div>

            <h1 className="hero-title">
              I Build <span className="accent">Data Pipelines</span> &amp;{" "}
              <span className="accent-blue">Web Applications</span>
            </h1>

            <p className="hero-desc">
              I&apos;m <strong className="ink-highlight">Kaucikan Gajendran</strong>, a Computer
              Science and Business Systems undergraduate. I build scalable ETL pipelines with{" "}
              <span className="tech-accent-green">Python, SQL, PySpark, Databricks, AWS</span> and{" "}
              <span className="tech-accent-green">Delta Lake</span>, and full-stack applications
              with <span className="tech-accent-blue">React.js, FastAPI</span> and{" "}
              <span className="tech-accent-blue">Node.js</span>.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary-green">
                <span>View My Work</span>
                <ArrowRightIcon size={15} />
              </a>
              <a href="/Kaucikan.pdf" download="Kaucikan.pdf" className="btn-secondary-glass">
                <span>Download CV</span>
                <DownloadIcon />
              </a>
            </div>

            <div className="hero-socials">
              <span>Find Me On</span>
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

          <div className="hero-right">
            <div className="hero-photo-frame">
              <img
                src="/hero-bg.jpg"
                alt="Kaucikan Gajendran"
                className="hero-photo"
                width="1024"
                height="576"
                decoding="async"
              />
            </div>

            <div className="hud-widget">
              <div className="hud-label-row">
                <span className="hud-live-badge">
                  <span className="hud-live-dot" aria-hidden="true" />
                  Code Snapshot
                </span>
                <span className="hud-file-tag">profile.ts</span>
              </div>
              <pre className="code-block">
                <span className="code-kw">const</span>{" "}
                <span className="code-var">developer</span> <span className="code-op">=</span>{" "}
                {"{\n  "}
                <span className="code-prop">name</span>
                <span className="code-op">:</span>{" "}
                <span className="code-str">&quot;Kaucikan&quot;</span>,{"\n  "}
                <span className="code-prop">skills</span>
                <span className="code-op">:</span> [<span className="code-str">&quot;Python&quot;</span>,{" "}
                <span className="code-str">&quot;SQL&quot;</span>,{" "}
                <span className="code-str">&quot;PySpark&quot;</span>,{" "}
                <span className="code-str">&quot;React.js&quot;</span>,{" "}
                <span className="code-str">&quot;FastAPI&quot;</span>],{"\n  "}
                <span className="code-prop">passion</span>
                <span className="code-op">:</span>{" "}
                <span className="code-str">&quot;Turning data into solutions&quot;</span>
                {"\n}"};
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
