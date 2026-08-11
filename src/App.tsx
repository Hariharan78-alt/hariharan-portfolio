import { lazy, Suspense } from 'react';
import { Navbar, CustomCursor, HudOverlay } from '@/components/ui';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Achievements from '@/components/sections/Achievements';

const Contact = lazy(() => import('@/components/sections/Contact'));

function SectionLoader() {
  return <div className="min-h-screen bg-navy-950" aria-label="Loading section" />;
}

function App() {
  return (
    <div className="min-h-screen bg-navy-950 overflow-x-hidden">
      <CustomCursor />
      <HudOverlay />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
