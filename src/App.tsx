import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { Hero } from './components/Hero';
import { Luna } from './components/Luna';
import { CoreDivisions } from './components/CoreDivisions';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { YouTubeSection } from './components/YouTubeSection';
import { Contact } from './components/Contact';
import { MusicPlayer } from './components/MusicPlayer';

export interface NavItem {
  label: string;
  id: string;
  step: string;
}

// Luna-style numbered sections (scroll-type landing)
export const navItems: NavItem[] = [
  { label: '홈', id: 'hero', step: '01' },
  { label: 'Luna AGI', id: 'luna', step: '02' },
  { label: '핵심 도메인', id: 'divisions', step: '03' },
  { label: '기술 스택', id: 'skills', step: '04' },
  { label: '주요 프로젝트', id: 'projects', step: '05' },
  { label: '유튜브', id: 'youtube', step: '06' },
  { label: '연락처', id: 'contact', step: '07' },
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = navItems.map((item) => document.getElementById(item.id));

    const observerOption = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, observerOption);
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-bg-base text-text-primary selection:bg-brand-accent-soft selection:text-brand-accent">
      <Sidebar
        items={navItems}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div id="main-shell" className="flex-1 flex flex-col min-w-0">
        <TopHeader
          items={navItems}
          activeSection={activeSection}
          scrollProgress={scrollProgress}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobile={() => setMobileMenuOpen((o) => !o)}
        />

        <main id="content-viewport" className="flex-1">
          <Hero />
          <Luna />
          <CoreDivisions />
          <Skills />
          <Projects />
          <YouTubeSection />
          <Contact />
        </main>
      </div>

      <MusicPlayer />
    </div>
  );
}

export default App;
