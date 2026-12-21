"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../data/portfolioData";
import { ArrowRightIcon, CodeSlashIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navbarWrapRef = useRef(null);
  const activeSectionRef = useRef("home");

  const closeMobileNav = () => setMobileMenuOpen(false);

  useEffect(() => {
    const setActiveIfChanged = (nextId) => {
      if (nextId && activeSectionRef.current !== nextId) {
        activeSectionRef.current = nextId;
        setActiveSection(nextId);
      }
    };

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return undefined;
    }

    const visibleSections = new Map();
    let scrollTicking = false;

    const checkBottomContact = () => {
      scrollTicking = false;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveIfChanged("contact");
        return true;
      }
      return false;
    };

    const handleScroll = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(checkBottomContact);
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (checkBottomContact()) return;

        if (visibleSections.size > 0) {
          let topId = null;
          let bestRatio = -1;
          sections.forEach((sec) => {
            const ratio = visibleSections.get(sec.id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              topId = sec.id;
            }
          });
          setActiveIfChanged(topId);
        }
      },
      {
        rootMargin: "-100px 0px -35% 0px",
        threshold: [0.15, 0.4]
      }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMobileNav();
      }
    };

    const handleClickOutside = (e) => {
      if (navbarWrapRef.current && !navbarWrapRef.current.contains(e.target)) {
        closeMobileNav();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1024) {
        closeMobileNav();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="navbar-wrap" id="navbar-wrap" ref={navbarWrapRef}>
      <div className="container">
        <nav className="navbar" aria-label="Primary navigation">
          <a href="#home" className="brand">
            <span className="brand-icon" aria-hidden="true">
              <CodeSlashIcon size={16} />
            </span>
            <span>KAUCIKAN</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? "active" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="btn-glass-outline nav-talk-desktop">
              <span>Let&apos;s Talk</span>
              <ArrowRightIcon size={14} />
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              id="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <MenuIcon />
            </button>
          </div>
        </nav>

        <div className={`mobile-nav${mobileMenuOpen ? " open" : ""}`} id="mobile-nav">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? "active" : undefined}
                  onClick={closeMobileNav}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn-primary-green mobile-nav-cta"
            onClick={closeMobileNav}
          >
            <span>Let&apos;s Talk</span>
            <ArrowRightIcon size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
