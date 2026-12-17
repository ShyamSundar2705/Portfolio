import { closing, navLinks, personal, projects } from "@/data/portfolio";
import { arrow, esc, linkAttrs, monoMark } from "@/lib/html";

// footer.closing (layout-v4.md): row 1 the dealt close (close-type: the h2, a line, the big button across
// the .wrap), row 2 the dealt footer-columns, named and ordered as the nav.

const col = (title: string, links: { label: string; href: string }[]): string =>
  `<div class="span-2 footer__col"><h3>${esc(title)}</h3><ul>${links
    .map((l) => `<li><a ${linkAttrs(l.href)}>${esc(l.label)}</a></li>`)
    .join("")}</ul></div>`;

const markup = (): string => {
  const [projectsLink, awsLink, recordLink, skillsLink] = navLinks;
  return `<div class="closing__cta close--type">
    <div class="section-head"><h2 id="close-h">${esc(closing.h2)}</h2><p class="t-small muted">${esc(closing.line)}</p></div>
    <a class="btn btn--primary btn--xl btn--wide" href="#message">${esc(personal.mainAction)}${arrow}</a>
  </div>
  <div class="closing__links">
    <div class="grid">
      <div class="span-4 stack-4">
        <a class="nav__logo" href="#top"><span class="mark" data-mark="dots" aria-hidden="true"></span>${esc(personal.shortName)}</a>
        <p class="footer__lede">${esc(closing.lede)}</p>
      </div>
      ${col(
        projectsLink.label,
        projects.map((p) => ({ label: p.shortTitle, href: `#${p.id}` })),
      )}
      ${col(awsLink.label, [{ label: closing.footerLinks.aws, href: awsLink.href }])}
      ${col(recordLink.label, [{ label: closing.footerLinks.record, href: recordLink.href }])}
      ${col(skillsLink.label, [
        { label: closing.footerLinks.skills, href: skillsLink.href },
        { label: closing.footerLinks.contact, href: "#message" },
      ])}
    </div>
    <div class="footer__legal">
      <span>${esc(closing.legal)}</span>
      <div class="socials">
        <a ${linkAttrs(personal.github)} aria-label="GitHub">${monoMark("si-github.svg")}</a>
        <a ${linkAttrs(personal.linkedin)} aria-label="LinkedIn">${monoMark("linkedin.svg")}</a>
      </div>
      <span class="credits">${esc(closing.trademarks)}</span>
    </div>
  </div>`;
};

export const Footer = () => (
  <footer suppressHydrationWarning className="footer closing g2m" id="contact" aria-labelledby="close-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </footer>
);
