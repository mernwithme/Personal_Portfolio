import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { Navbar } from './components/Navbar';
import { ThemeProvider } from './context/ThemeContext';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Credentials } from './sections/Credentials';
import { ExperienceEducation } from './sections/ExperienceEducation';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent)] focus:text-white focus:text-sm"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <ExperienceEducation />
            <Credentials />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
