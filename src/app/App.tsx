import { HeroLuxury } from "./components/HeroLuxury";
import { AboutSection } from "./components/AboutSection";
import { SkillsGallery } from "./components/SkillsGallery";
import { Timeline } from "./components/Timeline";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Navigation } from "./components/Navigation";
import { ScrollProgress } from "./components/ScrollProgress";
import { BackToTop } from "./components/BackToTop";
import { PageLoader } from "./components/PageLoader";

export default function App() {
  return (
    <>
      <PageLoader />
      <div className="relative size-full scroll-smooth">
        <ScrollProgress />
        <Navigation />
        <HeroLuxury />
        <AboutSection />
        <SkillsGallery />
        <Timeline />
        <Projects />
        <Education />
        <Contact />
        <BackToTop />
      </div>
    </>
  );
}