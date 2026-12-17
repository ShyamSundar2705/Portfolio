import { navLinks, personal } from "@/data/portfolio";
import type { NavLink } from "@/data/portfolio";
import { esc, linkAttrs } from "@/lib/html";

// nav-mega (tasteskill sections-library.md): one fixed, opaque bar on the page's .wrap. The Projects
// word opens a panel of link columns and one picture card; system.js adds the phone sheet.

const chev =
  '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const menu = (link: NavLink): string => {
  if (!link.menu) return "";
  const { columns, card } = link.menu;
  const cols = columns
    .map(
      (col) => `<div class="menu-col span-3">
        <p class="t-label">${esc(col.label)}</p>
        ${col.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}<span>${esc(l.line)}</span></a>`).join("")}
      </div>`,
    )
    .join("");
  return `<div class="nav__menu"><div class="wrap grid">
    ${cols}
    <a class="menu-card span-3 start-10" href="${esc(card.href)}">
      <div class="panel" aria-hidden="true"><div class="stage stage--fade-br"><div class="at-corner" style="--ax:24px;--ay:24px">
        <div class="ui ui-notify" data-ui="notify"><ul class="ui-notify__list">
          <li class="ui-note"><span class="ui-agent ui-note__av" aria-hidden="true"></span><span class="ui-note__text"><span class="ui-note__title">${esc(card.note.title)}<time>${esc(card.note.time)}</time></span><span class="ui-note__body">${esc(card.note.body)}</span></span></li>
        </ul></div>
      </div></div></div>
      <span class="t-card">${esc(card.title)}</span>
      <span class="t-small muted">${esc(card.line)}</span>
    </a>
  </div></div>`;
};

const markup = (): string => `
  <a class="skip-link" href="#top">Skip to content</a>
  <a class="nav__logo" href="#top"><span class="mark" data-mark="dots" aria-hidden="true"></span><span class="nav__name">${esc(personal.shortName)}</span></a>
  <nav class="nav__links" aria-label="Main">
    ${navLinks
      .map(
        (link) =>
          `<div class="nav__item"><a class="nav__link" href="${esc(link.href)}">${esc(link.label)}${link.menu ? ` ${chev}` : ""}</a>${menu(link)}</div>`,
      )
      .join("")}
  </nav>
  <div class="nav__actions">
    <a class="nav__link" ${linkAttrs(personal.resumeUrl)}>${esc(personal.resumeLabel)}</a>
    <a class="btn btn--primary" href="#message">${esc(personal.mainAction)}</a>
  </div>
  <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
  </button>`;

export const Navbar = () => (
  <header suppressHydrationWarning className="nav">
    <div suppressHydrationWarning className="wrap nav__bar" dangerouslySetInnerHTML={{ __html: markup() }} />
  </header>
);
