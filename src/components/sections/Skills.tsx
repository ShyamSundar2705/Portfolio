import { skills, skillsSection } from "@/data/portfolio";
import { esc, icon } from "@/lib/html";

// integrations-grid, big grid (sections-library.md): one frame across the .wrap holding every tool by its
// real full-colour icon over its name, in the data's group order (the group
// is each tile's title). Five across on a desktop, three below 1024px.

const markup = (): string => {
  const tiles = skills
    .flatMap((group) => group.items.map((item) => ({ ...item, group: group.category })))
    .map(
      (item) =>
        `<li class="skill" title="${esc(item.group)}"><span class="t-label">${esc(item.name)}</span><span class="ic-tile ic-tile--56">${icon(item.icon, 32)}</span></li>`,
    )
    .join("");
  return `<div class="section-head"><h2 id="skills-h">${esc(skillsSection.h2)} <span class="muted">${esc(skillsSection.muted ?? "")}</span></h2></div>
  <ul class="skills__grid" aria-label="Tools and languages">${tiles}</ul>`;
};

export const Skills = () => (
  <section suppressHydrationWarning className="section bg-dusk" id={skillsSection.id} aria-labelledby="skills-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
