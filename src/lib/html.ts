// Helpers for the kit markup the sections render as static HTML.
// The sections hand their inner markup to React as a string (dangerouslySetInnerHTML) so the kit's
// scripts (assets/system.js, motion.js, diagrams, moments) can draw into it after load without React
// hydration undoing their work.
import fs from "node:fs";
import path from "node:path";

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const esc = (value: string | number): string =>
  String(value).replace(/[&<>"']/g, (ch) => ENTITIES[ch] ?? ch);

export const arrow =
  '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

export const isExternal = (href: string): boolean => /^https?:\/\//.test(href);

export const linkAttrs = (href: string): string =>
  isExternal(href) ? `href="${esc(href)}" rel="noopener"` : `href="${esc(href)}"`;

const iconName = (id: string): string => {
  const [set, name] = id.includes(":") ? id.split(":") : ["", id];
  return set === "ui" ? `ui-${name}` : name;
};

export const iconFile = (id: string): string => `/assets/icons/${iconName(id)}.svg`;

// Reads the file icons.mjs wrote (public/assets/icons) at build time: an interface glyph is inlined so it
// takes the text colour; a logo stays an <img>, with the kit's ic-ink / ic-paper / ic-wide classes when the
// file carries that decision (data-ic). A file not fetched yet still renders as an <img>.
const readIcon = (id: string): string | null => {
  const file = path.join(process.cwd(), "public", "assets", "icons", `${iconName(id)}.svg`);
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
};

// A one-colour mark (footer social links) inlined from its file so it takes the text colour.
export const monoMark = (file: string, size = 20): string => {
  const svg = fs.readFileSync(path.join(process.cwd(), "public", "assets", "icons", file), "utf8");
  return svg
    .replace(/<\?xml[^>]*>/, "")
    .replace(/<svg([^>]*?)\s(?:width|height)="[^"]*"/g, "<svg$1")
    .replace(/<svg([^>]*?)\s(?:width|height)="[^"]*"/g, "<svg$1")
    .replace("<svg", `<svg class="ic ic-svg ic-${size}" aria-hidden="true" fill="currentColor"`);
};

export const icon = (id: string, size = 32): string => {
  const svg = readIcon(id);
  if (id.startsWith("ui:") && svg) {
    return svg
      .replace(/<\?xml[^>]*>/, "")
      .replace("<svg", `<svg class="ic ic-svg ic-${size}" aria-hidden="true" data-icon="${esc(id)}"`);
  }
  const flags = svg?.match(/data-ic="([^"]+)"/)?.[1]?.split(/\s+/) ?? [];
  const box = svg?.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/);
  if (box && Number(box[1]) / Number(box[2]) > 1.8) flags.push("wide");
  const extra = flags.map((flag) => ` ic-${flag}`).join("");
  return `<img class="ic ic-${size}${extra}" data-icon="${esc(id)}" src="${esc(iconFile(id))}" alt="" width="${size}" height="${size}" loading="lazy">`;
};
