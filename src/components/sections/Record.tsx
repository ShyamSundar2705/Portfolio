import { education, experiences, recordSection, stats } from "@/data/portfolio";
import { esc } from "@/lib/html";

// The page's dealt moment, counter-rolls (assets/moments): the three figures from the brief roll once
// like an odometer when the row comes on screen, and stand as written under reduced motion and on a
// phone. Under them, the internships and the degree as ruled rows.

const markup = (): string => `<div class="section-head"><h2 id="record-h">${esc(recordSection.h2)}</h2></div>
  <div class="grid grid--top">
    <div class="span-5 stats record__stats" data-moment="counter-rolls">
      ${stats.map((s) => `<div class="stat"><p class="t-stat">${esc(s.value)}</p><p class="t-small muted">${esc(s.label)}</p></div>`).join("")}
    </div>
    <ul class="rows span-6 start-7">
      ${experiences
        .map(
          (e) =>
            `<li><span class="rows__name">${esc(e.role)}</span><span class="rows__value">${esc(e.duration)}</span><p class="muted">${esc(e.org)}</p></li>`,
        )
        .join("")}
      <li><span class="rows__name">${esc(education.degree)}</span><span class="rows__value">${esc(education.year)}</span><p class="muted">${esc(education.college)}</p></li>
    </ul>
  </div>`;

export const Record = () => (
  <section suppressHydrationWarning className="section" id={recordSection.id} aria-labelledby="record-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
