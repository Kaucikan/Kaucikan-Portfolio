"use client";

import { useRef, useState } from "react";
import { SKILL_CATEGORIES, SKILL_DATA } from "../data/portfolioData";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const tabRefs = useRef([]);

  const items = SKILL_DATA[activeCategory] || SKILL_DATA.frontend;

  const activateByIndex = (index, shouldFocus = false) => {
    const category = SKILL_CATEGORIES[index];
    if (!category) return;
    setActiveCategory(category.id);
    if (shouldFocus) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    let nextIndex = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % SKILL_CATEGORIES.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = SKILL_CATEGORIES.length - 1;
    }

    if (nextIndex !== -1) {
      e.preventDefault();
      activateByIndex(nextIndex, true);
    }
  };

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Skills</span>
            <h2 className="section-title">Technologies I Work With</h2>
          </div>
        </div>

        <div className="glass skills-shell reveal">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((category, index) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  id={`tab-${category.id}`}
                  className={`skill-tab${isSelected ? " active" : ""}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="tech-cards"
                  tabIndex={isSelected ? 0 : -1}
                  data-category={category.id}
                  onClick={() => activateByIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div
            key={activeCategory}
            className="tech-cards"
            id="tech-cards"
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
            tabIndex={0}
          >
            {items.map((item, idx) => (
              <div
                key={`${activeCategory}-${item.name}`}
                className="tech-tile"
                style={{ "--i": idx }}
              >
                <div className="tech-badge">{item.code}</div>
                <span className="tech-name">{item.name}</span>
              </div>
            ))}
          </div>

          <div className="skills-orb">
            <div className="orb-ring">&lt;/&gt;</div>
          </div>
        </div>
      </div>
    </section>
  );
}
