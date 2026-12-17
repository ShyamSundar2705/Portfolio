import { contactForm, personal } from "@/data/portfolio";
import { esc, linkAttrs } from "@/lib/html";

// booking-form (sections-library.md, system.md Forms), run by assets/system.js: labels you can see, each
// error under its field, the status line, success only after EmailJS answers. The form posts to EmailJS's
// send-form endpoint (the brief's form service); its keys come from NEXT_PUBLIC_EMAILJS_* in .env.local.

const c = contactForm;

const hidden = (): string =>
  [
    ["service_id", process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? ""],
    ["template_id", process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? ""],
    ["user_id", process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? ""],
  ]
    .map(([name, value]) => `<input type="hidden" name="${name}" value="${esc(value)}">`)
    .join("");

const field = (f: (typeof c.fields)[number]): string => {
  const id = `f-${f.name}`;
  const common = `id="${id}" name="${esc(f.name)}" required aria-describedby="${id}-err"`;
  const input =
    f.name === "message"
      ? `<textarea ${common} rows="4"></textarea>`
      : f.name === "from_email"
        ? `<input ${common} type="email" autocomplete="email" inputmode="email">`
        : `<input ${common} type="text" autocomplete="name">`;
  const full = f.name === "message" ? " field--full" : "";
  return `<div class="field${full}"><label for="${id}">${esc(f.label)}</label>${input}<p class="field__error" id="${id}-err" hidden>${esc(f.error)}</p></div>`;
};

const markup = (): string => `<div class="section-head"><h2 id="message-h">${esc(c.h2)}</h2></div>
<div class="grid grid--top">
  <div class="span-5 stack-6">
    <p class="t-lead">${esc(c.lead ?? "")}</p>
    <p><a class="link" ${linkAttrs(personal.linkedin)}>${esc(c.linkedinLabel)}</a></p>
  </div>
  <form class="form contact__form span-6 start-7" action="${esc(c.endpoint)}" method="post" enctype="multipart/form-data" data-endpoint="${esc(c.endpoint)}" data-sent="${esc(c.sent)}" novalidate>
    ${hidden()}
    ${c.fields.map(field).join("")}
    <div class="btn-row"><button class="btn btn--primary" type="submit">${esc(personal.mainAction)}</button></div>
    <p class="form__status" role="status" data-form-status></p>
    <p class="t-small muted">${esc(c.replyLine)}</p>
  </form>
</div>`;

export const Contact = () => (
  <section suppressHydrationWarning className="section" id={c.id} aria-labelledby="message-h">
    <div suppressHydrationWarning className="wrap" dangerouslySetInnerHTML={{ __html: markup() }} />
  </section>
);
