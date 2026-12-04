import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LayoutChrome } from './components/LayoutCrome';
import { PortfolioSections } from './components/PortfolioSections';
import { TestimonialSection } from './components/TestimonialSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetail } from './pages/ProjectDetail';

const SECTION_IDS = [
  'introduce',
  'about',
  'resume',
  'services',
  'skills',
  'portfolio',
  'testimonial',
  'contact',
];

const HomePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('introduce');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 280;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-white">
      <LayoutChrome activeSection={activeSection} />
      <main className="lg:ml-[390px] xl:ml-[603px] xl:mr-[110px] px-6 md:px-12 max-w-[820px]">
        <PortfolioSections />
        <TestimonialSection />
        <ContactSection />
      </main>
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;