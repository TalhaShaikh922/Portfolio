import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { OpeningIntro } from "@/components/OpeningIntro";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { Education } from "@/components/Education";
import { Hobbies } from "@/components/Hobbies";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {showIntro && <OpeningIntro onComplete={() => setShowIntro(false)} />}
      <AnimatedBackground />
      <Navigation />
      <main className="pb-20 md:pb-0">
        <div id="home">
          <Hero />
        </div>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Publications />
        <Education />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
