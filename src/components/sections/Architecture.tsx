import { architecture } from "@/data/portfolio";
import { esc, linkAttrs } from "@/lib/html";

// split-text-left (sections-library.md): the h2, the mechanism in order and three facts on span-5; on
// span-6 start-7 a lanes diagram (assets/diagrams) of the Resume Analyzer's AWS path, pulsing once a cycle.

const a = architecture;

const spec = JSON.stringify({
  layout: "lanes",
  alt: a.diagram.alt,
  curve: "curve",
  ground: "dots",
  input: a.diagram.input,
  core: a.diagram.core,
  lanes: a.diagram.lanes,
  motion: { cycle: 3.2, pulse: "none" },
}).replace(/</g, "\\u003c");

const markup = (): string => `<div class="grid grid--top">
  <div class="span-5 stack-6">
    <h2 id="aws-h">${esc(a.h2)}</h2>
    <p class="t-lead">${esc(a.lead ?? "")}</p>
    <ul class="facts">${a.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <p><a class="link" ${linkAttrs(a.link.href)}>${esc(a.link.label)}</a></p>
  </div>
  <div class="panel span-6 start-7">
    <div class="dg" data-diagram data-dg-still><script type="application/json">${spec}</script></div>
  </div>
</div>`;

export const Architecture = () => (
  <section suppressHydrationWarning className="section" id={a.id} aria-labelledby="aws-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
