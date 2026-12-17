import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Architecture } from "@/components/sections/Architecture";
import { Record } from "@/components/sections/Record";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

// Plan in screens (1440x900): hero 1 · projects 2 (features-2x2) · aws 1 (split + lanes diagram) ·
// record 1 (counter-rolls moment, rows) · skills 1 (integrations grid) · message 1 (form) · footer 1.

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Projects />
        <Architecture />
        <Record />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
