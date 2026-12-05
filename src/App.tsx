import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LayoutChrome } from './components/LayoutCrome';
import { PortfolioSections } from './components/PortfolioSections';
import { TestimonialSection } from './components/TestimonialSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetail } from './pages/ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

const HomePage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('introduce');
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Top Scroll Progress Bar
      gsap.to('.gsap-scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });

      // 2. Stacked Card Pinning + Active Section Detection
      const sections = gsap.utils.toArray<HTMLElement>('main section');

      sections.forEach((sec, i) => {
        gsap.set(sec, {
          zIndex: i + 10,
          position: 'relative',
          backgroundColor: '#1F1F1F',
          minHeight: '100vh',
          filter: 'none',
        });

        // Update activeSection for Navbar & Floating Projects Badge
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveSection(sec.id),
          onEnterBack: () => setActiveSection(sec.id),
        });

        if (i < sections.length - 1) {
          const nextSec = sections[i + 1];

          ScrollTrigger.create({
            trigger: sec,
            start: () =>
              sec.offsetHeight <= window.innerHeight ? 'top top' : 'bottom bottom',
            endTrigger: nextSec,
            end: 'top top',
            pin: true,
            pinSpacing: false,
          });

          ScrollTrigger.create({
            trigger: nextSec,
            start: 'top top',
            onEnter: () => gsap.set(sec, { visibility: 'hidden' }),
            onLeaveBack: () => gsap.set(sec, { visibility: 'visible' }),
          });
        }
      });

      // 3. Number Counter Animation (1.3+, 7+)
      gsap.utils.toArray<HTMLElement>('.gsap-counter').forEach((counter) => {
        const target = parseFloat(counter.dataset.target || '0');
        const decimals = Number(counter.dataset.decimals || 0);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            counter.innerText = obj.val.toFixed(decimals);
          },
        });
      });

      // 4. Stagger Wave for Skills & About Cards
      gsap.utils.toArray<HTMLElement>('.gsap-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.gsap-stagger-item');
        if (items.length) {
          gsap.fromTo(
            items,
            { y: 30, scale: 0.92, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: 'back.out(1.4)',
              scrollTrigger: {
                trigger: group,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      });
    }, pageRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      clearTimeout(timer);
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#1F1F1F] text-white relative">
      <div className="gsap-scroll-progress fixed top-0 left-0 right-0 h-[3px] bg-[#28E98C] origin-left scale-x-0 z-50" />

      <LayoutChrome activeSection={activeSection} />

      <main className="lg:ml-[390px] xl:ml-[603px] xl:mr-[110px] px-4 md:px-10 max-w-[840px]">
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