import { codeLinkLabel, projects, projectsSection } from "@/data/portfolio";
import type { Project, ProjectVisual } from "@/data/portfolio";
import { esc, linkAttrs } from "@/lib/html";

// features-2x2 on the dark page (sections-library.md): four cards, each a box with a flush panel on the lit
// ground holding one kit fragment (assets/ui) rewritten to the project's own subject. Two screens (.g2):
// the h2 and the first two cards, then the next two. The first card's fragment is the group's one loop.

const searchIco =
  '<span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg></span>';

const fragment = (v: ProjectVisual): string => {
  switch (v.kind) {
    case "search":
      return `<div class="ui ui-panel ui-search" data-ui="search">
        <div class="ui-search__field">
          <svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
          <span class="ui-search__q"><span data-search-q>${esc(v.query)}</span><i class="ui-search__caret"></i></span>
          <kbd class="ui-search__kbd">Ctrl K</kbd>
        </div>
        <div class="ui-search__group">${esc(v.group)}</div>
        <ul class="ui-search__list" data-search-list>
          ${v.rows
            .map(
              (r, i) =>
                `<li class="ui-search__row${i === 0 ? " is-sel" : ""}">${searchIco}<span class="ui-search__t">${esc(r.title)}</span><span class="ui-search__m">${esc(r.meta)}</span></li>`,
            )
            .join("")}
        </ul>
        <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
      </div>`;
    case "stat": {
      const step = 400 / v.bars.length;
      const bars = v.bars
        .map((b, i) => {
          const h = (b / 100) * 120;
          return `<rect rx="3" x="${(i * step).toFixed(2)}" y="${(120 - h).toFixed(2)}" width="${(step - 8).toFixed(2)}" height="${h.toFixed(2)}"/>`;
        })
        .join("");
      return `<div class="ui ui-panel ui-stat" data-ui="stat" data-from="${v.from}" data-to="${v.value}" data-suffix="%" data-ui-opts='{"fill":true}'>
        <div class="ui-stat__head">
          <div class="ui-stat__top"><span class="ui-stat__label">${esc(v.label)}</span><span class="ui-stat__range">${esc(v.range)}</span></div>
          <div class="ui-stat__line">
            <span class="ui-stat__num" data-stat-num>${v.value}%</span>
            <span class="ui-chip ui-chip--plain ui-stat__delta">${esc(v.delta)}</span>
            <span class="ui-stat__sub">${esc(v.sub)}</span>
          </div>
        </div>
        <div class="ui-stat__chart">
          <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
            <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
            <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
            <g class="ui-stat__bars">${bars}</g>
          </svg>
          <div class="ui-stat__axis" aria-hidden="true">${v.axis.map((a) => `<span>${esc(a)}</span>`).join("")}</div>
        </div>
      </div>`;
    }
    case "notify":
      return `<div class="ui ui-notify" data-ui="notify"><ul class="ui-notify__list" data-notify-list>
        ${v.items
          .map(
            (n, i) =>
              `<li class="ui-note">${
                n.avatar
                  ? `<span class="ui-avatar ui-note__av" data-tone="${i + 3}">${esc(n.avatar)}</span>`
                  : '<span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span>'
              }<span class="ui-note__text"><span class="ui-note__title">${esc(n.title)}<time>${esc(n.time)}</time></span><span class="ui-note__body">${esc(n.body)}</span></span></li>`,
          )
          .join("")}
      </ul></div>`;
    case "toggles":
      return `<div class="ui ui-panel ui-toggles" data-ui="toggles">
        <div class="ui-head">
          <svg class="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5h11M4 13.5V7l4-3.5L12 7v6.5"/></svg>
          <div class="ui-title">${esc(v.title)}</div><span class="ui-spacer"></span><div class="ui-meta" data-tg-count>${esc(v.count)}</div>
        </div>
        <ul class="ui-toggles__list">
          ${v.rows
            .map(
              (r) =>
                `<li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">${esc(r.label)}</span><span class="ui-tg__sub">${esc(r.sub)}</span></span><button class="ui-switch${r.on ? " is-on" : ""}" type="button" role="switch" aria-checked="${r.on}" aria-label="${esc(r.label)}" tabindex="-1"><i></i></button></li>`,
            )
            .join("")}
        </ul>
      </div>`;
  }
};

// where each fragment sits in its panel (sections-library.md, features-2x2)
const placement = (v: ProjectVisual, loop: boolean): string => {
  const l = loop ? " data-ui-loop" : "";
  switch (v.kind) {
    case "search":
    case "stat":
      return `<div class="at-rise fit to-edge" style="--fit-max:400px;--ax:max(24px, 50% - 200px);--ay:32px;--ay-sm:24px"${l}>`;
    case "notify":
      return `<div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 180px);--ay-sm:calc(100% - 180px)"${l}>`;
    case "toggles":
      return `<div class="at-right to-edge" style="--ax:32px;--ay:56px"${l}>`;
  }
};

// The group's one loop sits on the gesture card: its switches flip while every word stays readable.
const loopCard = 3;

const card = (p: Project, i: number): string => `<article class="card card--row span-6" id="${esc(p.id)}">
  <h3>${esc(p.cardTitle)}</h3>
  <p>${esc(p.body)} <a class="link" ${linkAttrs(p.github)}>${esc(codeLinkLabel)}</a></p>
  <div class="panel panel--flush" role="img" aria-label="${esc(p.visualLabel)}">
    <div class="stage" aria-hidden="true" inert>${placement(p.visual, i === loopCard)}${fragment(p.visual)}</div></div>
  </div>
</article>`;

const markup = (): string => `<div class="group">
    <div class="section-head"><h2 id="projects-h">${esc(projectsSection.h2)} <span class="muted">${esc(projectsSection.muted ?? "")}</span></h2></div>
    <div class="grid">${projects.slice(0, 2).map(card).join("")}</div>
  </div>
  <div class="grid">${projects
    .slice(2)
    .map((p, i) => card(p, i + 2))
    .join("")}</div>`;

export const Projects = () => (
  <section suppressHydrationWarning className="section g2 bg-band bg-bleed" id={projectsSection.id} aria-labelledby="projects-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
