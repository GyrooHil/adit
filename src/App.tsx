import { MotionConfig } from 'motion/react';
import { ApplicationsSection } from './components/ApplicationsSection';
import { CflSection } from './components/CflSection';
import { ComparisonSection } from './components/ComparisonSection';
import { CursorFlashlight } from './components/CursorFlashlight';
import { DefinitionSection } from './components/DefinitionSection';
import { DerivationSimulator } from './components/DerivationSimulator';
import { DriveVideoSection } from './components/DriveVideoSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LbaVisualizer } from './components/LbaVisualizer';
import { Navbar } from './components/Navbar';
import { QuizSection } from './components/QuizSection';
import { ShootingStarsBackdrop } from './components/ShootingStarsBackdrop';

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
        <CursorFlashlight />
        <Navbar />
        <main id="top" className="flex-1">
          <HeroSection />
          <div className="relative">
            <ShootingStarsBackdrop />
            <div className="relative z-10">
              <DriveVideoSection />
              <DefinitionSection />
              <CflSection />
              <ComparisonSection />
              <DerivationSimulator />
              <LbaVisualizer />
              <ApplicationsSection />
              <QuizSection />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
