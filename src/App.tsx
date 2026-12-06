import { ComparisonSection } from './components/ComparisonSection';
import { DefinitionSection } from './components/DefinitionSection';
import { DerivationSimulator } from './components/DerivationSimulator';
import { DriveVideoSection } from './components/DriveVideoSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LbaVisualizer } from './components/LbaVisualizer';
import { Navbar } from './components/Navbar';
import { QuizSection } from './components/QuizSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection />
        <DriveVideoSection />
        <DefinitionSection />
        <ComparisonSection />
        <DerivationSimulator />
        <LbaVisualizer />
        <QuizSection />
      </main>
      <Footer />
    </div>
  );
}
