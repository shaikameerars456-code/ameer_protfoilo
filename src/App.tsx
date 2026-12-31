import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AgentProvider } from './components/AgentSystem';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { TechMarquee } from './components/TechMarquee';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { AgentTogglePill } from './components/AgentTogglePill';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AgentProvider>
        <div className="relative min-h-screen bg-[#0A0A0A] text-white">
          {/* Subtle tactile film grain overlay */}
          <div aria-hidden="true" className="noise-overlay" />

          <Navbar />

          <main>
            <Hero />
            <SelectedWork />
            <TechMarquee />
            <Experience />
            <About />
          </main>

          <Contact />

          {/* Fixed Bottom Multiplayer Toggle Pill */}
          <AgentTogglePill />
        </div>
      </AgentProvider>
    </MotionConfig>
  );
}

export default App;
