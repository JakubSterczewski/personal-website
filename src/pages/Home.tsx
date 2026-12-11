import { profile } from "../data/portfolio";
import { useDocumentMeta } from "../lib/meta";
import Hero from "../components/sections/Hero";
import Work from "../components/sections/Work";
import Archive from "../components/sections/Archive";
import Coursework from "../components/sections/Coursework";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";

const TITLE = `${profile.name} - ${profile.role}`;
const DESCRIPTION =
  "Computer Science student and software developer in Warsaw. Full-stack web and mobile, interactive game systems in UEFN/Verse, and cloud infrastructure.";

export default function Home() {
  useDocumentMeta(TITLE, DESCRIPTION);
  return (
    <main>
      <Hero />
      <Work />
      <Archive />
      <Coursework />
      <About />
      <Contact />
    </main>
  );
}
