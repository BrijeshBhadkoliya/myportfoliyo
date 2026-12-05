import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapPortfolio = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left Sticky Profile Card Entry
      gsap.from('.gsap-profile-card', {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      // 2. Hero Section Stagger Text & Stats
      gsap.from('.gsap-hero-item', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // 3. Rotating "MY PROJECTS" Circular Badge (Continuous Spin)
      gsap.to('.gsap-spin-badge', {
        rotation: 360,
        duration: 12,
        repeat: -1,
        ease: 'none',
      });

      // 4. Har Section ke Headings & Cards par Scroll Reveal
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 45,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // 5. Skills Circles / Cards Stagger Animation
      gsap.from('.gsap-skill-card', {
        scale: 0.85,
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 80%',
        },
      });

      // 6. Education & Experience Timeline Items Slide-In
      gsap.from('.gsap-timeline-item', {
        x: -35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#resume',
          start: 'top 80%',
        },
      });
    }, containerRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return containerRef;
};