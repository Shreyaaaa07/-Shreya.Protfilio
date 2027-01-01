import { useCallback, useState } from "react";
import { Preloader } from "./components/Preloader";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { SideRails } from "./components/SideRails";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { JourneySection } from "./components/JourneySection";
import { ProjectsSection } from "./components/ProjectsSection";
import { TechStackSection } from "./components/TechStackSection";
import { ActivitySection } from "./components/ActivitySection";
import { RightNowSection } from "./components/RightNowSection";
import { ContactSection } from "./components/ContactSection";
import { ResumeModal } from "./components/ResumeModal";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 print:bg-white">
      <div className="print:hidden">
        <CustomCursor />
        {!loaded && <Preloader onComplete={handleComplete} />}
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <SideRails />

        <main>
          <HeroSection ready={loaded} onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ExpertiseSection />
          <JourneySection />
          <ProjectsSection />
          <TechStackSection />
          <ActivitySection />
          <RightNowSection />
        </main>

        <ContactSection />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
