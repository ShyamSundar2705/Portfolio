import { hero, personal } from "@/data/portfolio";
import { arrow, esc, linkAttrs } from "@/lib/html";

// The dealt hero: centred (assets/layout/hero-centred.html). A news pill, the h1, the lead and two
// buttons, then VaidyaScribe's window rising out of the lit frame. The frame carries the page's one
// effect (grain-gradient); layout.js plays the exchange (data-ly-steps) and rests under reduced motion.

const w = hero.window;

const threads = w.threads
  .map(
    (t) =>
      `<div class="t${t.active ? " is-on" : ""}"><i style="--tone:${esc(t.tone)}">${esc(t.initials)}</i><b>${esc(t.name)}</b><time>${esc(t.time)}</time><span>${esc(t.line)}</span></div>`,
  )
  .join("");

const markup = (): string => `<div class="hero-text">
  <div class="hero__c">
    <a class="pill" href="${esc(hero.pill.href)}"><span>${esc(hero.pill.label)}</span><span class="muted">${esc(hero.pill.more)}</span></a>
    <h1 id="hero-h">${esc(hero.h1)}</h1>
    <p class="hero__lead">${esc(hero.lead)}</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="#message">${esc(personal.mainAction)}${arrow}</a>
      <a class="btn btn--secondary" ${linkAttrs(personal.resumeUrl)}>${esc(personal.resumeLabel)}</a>
    </div>
  </div>
  <div class="hero__window" data-fx="grain-gradient" data-fx-seed="7" role="img" aria-label="${esc(hero.windowLabel)}">
    <div class="ly-piece d-win d-win--dark" aria-hidden="true">
      <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span><b>${esc(w.title)}</b> · ${esc(w.detail)}</span><span class="sp"></span><span>${esc(w.right)}</span></div>
      <div class="d-win__body">
        <div class="inbox"><div class="q">${esc(w.search)}</div>${threads}</div>
        <div class="convo">
          <div class="d-chat" data-ly-steps="900">
            <div class="d-msg d-msg--me">${esc(w.said)}</div>
            <div class="d-tool" data-step>${esc(w.tool)}</div>
            <div class="d-msg d-msg--bot" data-step>${esc(w.note)}<small>${esc(w.noteMeta)}</small></div>
            <div class="acts" data-step><span>${esc(w.actions[0])}</span><span>${esc(w.actions[1])}</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;

export const Hero = () => (
  <section suppressHydrationWarning className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
