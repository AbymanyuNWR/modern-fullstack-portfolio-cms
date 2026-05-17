import { HeroSection } from "@/components/home/HeroSection";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import { SkillSection } from "@/components/home/SkillSection";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      
      <section id="projects">
        <ProjectShowcase />
      </section>

      <section id="experience">
        <ExperienceTimeline />
      </section>

      <section id="skills">
        <SkillSection />
      </section>

      <section id="contact">
        <ContactCTA />
      </section>
    </div>
  );
}
