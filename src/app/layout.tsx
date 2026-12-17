import type { Metadata, Viewport } from "next";
import { personal, site } from "@/data/portfolio";

// The page is built on the tasteskill kit (public/assets), loaded as plain files in the order the kit's
// starter.html gives: system.css, ui/cards.css, motion, backgrounds, layout, icons, the fragments' CSS,
// the diagram CSS, then public/site.css (the palette as start.mjs printed it, and the page CSS).
// Deal: software page, hero centred, palette blue-black-cornflower, type urbanist, radius soft, nav-mega,
// footer-columns, close-type, rhythm space, buttons tonal, mark dots, ground sage, effect grain-gradient
// (hero window), grounds bg-band (projects) and bg-dusk (skills), moment counter-rolls (record).

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.ogDescription,
    siteName: personal.name,
    locale: "en_IN",
    images: [{ url: site.shareImage, width: 1440, height: 900, alt: site.title }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.ogDescription, images: [site.shareImage] },
  other: { "site-kind": "software", "page-type": "software" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: site.themeColor,
};

const enter =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const momentGuard =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const styles = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/search/fragment.css",
  "/assets/ui/stat/fragment.css",
  "/assets/ui/notify/fragment.css",
  "/assets/ui/toggles/fragment.css",
  "/assets/diagrams/diagram.css",
  "/site.css",
];

const RootLayout = ({ children }: { children: React.ReactNode }) => (
  <html lang="en" data-type="software" data-radius="soft" data-ground="sage" data-buttons="tonal" data-motion="" suppressHydrationWarning>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* App Router has no _document: the root layout is the one place every page shares. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400..700&family=DM+Mono:wght@400;500&display=swap"
      />
      {styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      <script dangerouslySetInnerHTML={{ __html: enter }} />
      {/* The grounds must set their page tokens before the first paint, so this one script stays
          synchronous in the head, as the kit's starter.html loads it. */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src="/assets/backgrounds/backgrounds.js" />
      <script dangerouslySetInnerHTML={{ __html: momentGuard }} />
      <link rel="modulepreload" href="/assets/moments/moments.js" />
      <link rel="modulepreload" href="/assets/moments/lib.js" />
      <link rel="modulepreload" href="/assets/moments/counter-rolls/moment.js" />
    </head>
    <body suppressHydrationWarning>
      {children}
      <script type="module" src="/assets/system.js" defer />
      <script type="module" src="/assets/motion/motion.js" defer />
      <script type="module" src="/assets/layout/layout.js" defer />
      <script type="module" src="/assets/diagrams/mount.js" defer />
    </body>
  </html>
);

export default RootLayout;
