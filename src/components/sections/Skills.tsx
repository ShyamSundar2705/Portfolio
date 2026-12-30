import { skills, skillsSection } from "@/data/portfolio";
import type { SkillItem } from "@/data/portfolio";
import { esc, icon } from "@/lib/html";

// integrations-grid, grouped (sections-library.md): one row per skill group, its name as a small label on
// the left and the group's tools beside it, each a real full-colour icon over its name. Below 640px the
// label sits above its icons and the icons wrap. ic-dark turns on icon.css's dark-ground tile: a near-white
// plate, so every brand colour and the REST APIs glyph (drawn in the dark ground colour) read on it.

// A tool with a detail (AWS and its services) keeps the tile's size: the detail opens in a small popup on
// hover, on keyboard focus and on tap (the tile takes focus). It stays in the markup for screen readers.
const tile = (item: SkillItem): string => {
  if (!item.detail) {
    return `<li class="skill"><span class="t-label">${esc(item.name)}</span><span class="ic-tile ic-tile--56">${icon(item.icon, 32)}</span></li>`;
  }
  return `<li class="skill skill--tip" tabindex="0"><span class="t-label">${esc(item.name)}</span><span class="skill__tip">${esc(item.detail)}</span><span class="ic-tile ic-tile--56">${icon(item.icon, 32)}</span></li>`;
};

const markup = (): string => {
  const rows = skills
    .map(
      (group) =>
        `<li class="skills__row"><h3 class="skills__label">${esc(group.category)}</h3><ul class="skills__items" aria-label="${esc(group.category)}">${group.items.map(tile).join("")}</ul></li>`,
    )
    .join("");
  const muted = skillsSection.muted ? ` <span class="muted">${esc(skillsSection.muted)}</span>` : "";
  return `<div class="section-head"><h2 id="skills-h">${esc(skillsSection.h2)}${muted}</h2></div>
  <ul class="skills__groups" aria-label="Tools and languages, by group">${rows}</ul>`;
};

export const Skills = () => (
  <section suppressHydrationWarning className="section bg-dusk ic-dark" id={skillsSection.id} aria-labelledby="skills-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
