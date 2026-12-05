import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from './Reveal';
import {
  Home,
  User,
  Briefcase,
  Layers,
  Shapes,
  LayoutGrid,
  ArrowDown,
  PenTool,
  Code2,
  Share2,
} from 'lucide-react';
import {
  TIMELINE_DATA,
  SERVICES_DATA,
  SKILLS_DATA,
  PROJECTS_DATA,
} from '../data/protfoliyoData';

gsap.registerPlugin(ScrollTrigger);

export const PortfolioSections: React.FC = () => {
  const heroBadgeRef = useRef<HTMLAnchorElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const badge = heroBadgeRef.current;
    const hero = heroSectionRef.current;
    if (!badge || !hero) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance Stagger
      gsap.from('.gsap-hero-line', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
      });

      // 2. Scroll karte hi "MY PROJECTS" circle bottom-left corner mein dock ho jayega
      const mm = gsap.matchMedia();

   mm.add('(min-width: 1024px)', () => {
        const rect = badge.getBoundingClientRect();
        // Target position: Bottom-Right corner (right: 28px, bottom: 28px)
        const targetX = window.innerWidth - rect.width - 28 - rect.left;
        const targetY = window.innerHeight - rect.height - 28 - rect.top;

        gsap.to(badge, {
          x: targetX,
          y: targetY,
          scale: 0.72,
          backgroundColor: '#1A1A1A',
          borderColor: '#28E98C',
          boxShadow: '0 10px 30px rgba(40, 233, 140, 0.18)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '+=320',
            scrub: 0.6,
          },
        });
      });
    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 1. INTRODUCE (HERO) */}
      <section
        ref={heroSectionRef}
        id="introduce"
        className="relative pt-14 lg:pt-20 pb-20 overflow-visible"
      >
        {/* Subtle Ambient Background Glow */}
        <div className="pointer-events-none absolute -top-10 right-10 w-72 h-72 rounded-full bg-[#28E98C]/[0.06] blur-[100px]" />

        {/* Pill Badge */}
        <div className="gsap-hero-line inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-10">
          <Home size={13} className="text-[#28E98C]" />
          <span>INTRODUCE</span>
        </div>

        {/* Hero Heading */}
        <h1 className="gsap-hero-line text-4xl sm:text-6xl lg:text-[64px] font-light leading-[1.15] tracking-tight mb-7">
          Say Hi from <span className="text-[#28E98C] font-normal">Brijesh</span>,{' '}
          <span className="block sm:inline">Fullstack Developer</span>
        </h1>

        {/* Subtitle */}
        <p className="gsap-hero-line text-[#999999] text-base max-w-lg leading-relaxed mb-10">
          I turn complex ideas into fast, reliable web apps, and I love what I do.
          Just simple like that!
        </p>

        {/* Rotating Circular MY PROJECTS Badge (Scrolls to Bottom-Left Corner) */}
        <div className="gsap-hero-line flex justify-end mb-10 pr-4 relative z-40">
          <a
            ref={heroBadgeRef}
            href="#portfolio"
            aria-label="Scroll to Projects"
            className="pointer-events-auto relative w-36 h-36 rounded-full border border-[#333333] hover:border-[#28E98C] bg-[#1F1F1F]/90 backdrop-blur-sm flex items-center justify-center group transition-colors"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-28 h-28 animate-spin"
              style={{ animationDuration: '14s' }}
            >
              <defs>
                <path
                  id="circleTextPath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fill="#FFFFFF"
                fontSize="8.3"
                letterSpacing="2.4"
                className="uppercase"
              >
                <textPath href="#circleTextPath">
                  • MY PROJECTS • MY PROJECTS
                </textPath>
              </text>
            </svg>
            <ArrowDown
              size={24}
              className="absolute text-white group-hover:text-[#28E98C] group-hover:translate-y-1 transition"
            />
          </a>
        </div>

        {/* Animated Stats Cards Row */}
        <div className="gsap-hero-line grid grid-cols-2 gap-5 max-w-lg">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="border border-[#2E2E2E] hover:border-[#28E98C]/60 bg-[#1A1A1A]/60 rounded-[24px] p-6 transition-colors"
          >
            <p className="text-4xl sm:text-6xl font-light text-[#28E98C] mb-2">
              <span className="gsap-counter" data-target="1.3" data-decimals="1">
                0.0
              </span>
              +
            </p>
            <p className="text-[11px] uppercase tracking-wider text-[#999999] leading-relaxed">
              YEARS OF
              <br />
              EXPERIENCE
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="border border-[#2E2E2E] hover:border-[#28E98C]/60 bg-[#1A1A1A]/60 rounded-[24px] p-6 transition-colors"
          >
            <p className="text-4xl sm:text-6xl font-light text-[#28E98C] mb-2">
              <span className="gsap-counter" data-target="7" data-decimals="0">
                0
              </span>
              +
            </p>
            <p className="text-[11px] uppercase tracking-wider text-[#999999] leading-relaxed">
              PROJECTS COMPLETED ON
              <br />
              CSCODETECH
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT (Bento Card Layout + Stagger Animation) */}
      <section id="about" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <User size={13} />
            <span>ABOUT</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-10">
            Every great product begins with an even{' '}
            <span className="text-[#28E98C]">better problem to solve.</span>
          </h2>
        </Reveal>

        {/* Main About Bio Card */}
        <Reveal delay={0.15}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="border border-[#333333] hover:border-[#28E98C]/70 bg-[#1A1A1A]/70 rounded-[28px] p-8 sm:p-10 mb-6 transition-colors"
          >
            <p className="text-[#CCCCCC] text-[15px] sm:text-base leading-[1.85]">
              Since beginning my journey as a developer over a year ago, I&apos;ve
              engineered backend architectures, built real-time systems, and
              collaborated with teams to create scalable web applications for
              business use. I&apos;m quietly confident, naturally curious, and
              perpetually working on improving my chops one coding problem at a time.
            </p>
          </motion.div>
        </Reveal>

    
      </section>

      {/* 3. RESUME */}
      <section id="resume" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <Briefcase size={13} />
            <span>RESUME</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-12">
            Education &amp; <span className="text-[#28E98C]">Experience</span>
          </h2>
        </Reveal>

        <div className="border-l border-[#333333] ml-2 space-y-12">
          {TIMELINE_DATA.map((block, idx) => (
            <Reveal key={idx} delay={idx * 0.12}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative pl-12 group"
              >
                <span
                  className={`absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 rounded-full transition ${
                    idx === 0
                      ? 'bg-[#28E98C]'
                      : 'bg-[#666666] group-hover:bg-[#28E98C]'
                  }`}
                />
                <p className="text-sm text-[#999999] mb-5">{block.period}</p>
                <div className="space-y-6">
                  {block.roles.map((role, rIdx) => (
                    <div key={rIdx}>
                      <h3 className="text-xl sm:text-2xl font-normal text-white mb-1">
                        {role.title}
                      </h3>
                      <p className="text-xs text-[#999999]">{role.company}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <Layers size={13} />
            <span>SERVICES</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-10">
            My <span className="text-[#28E98C]">Specializations</span>
          </h2>
        </Reveal>

        <div className="gsap-stagger-group space-y-4">
          {SERVICES_DATA.map((service, idx) => (
            <div key={idx} className="gsap-stagger-item">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="border border-[#333333] hover:border-[#28E98C] rounded-[20px] p-8 sm:p-9 transition"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-2xl font-normal text-white">
                    {service.title}
                  </h3>
                  <div className="text-[#28E98C]">
                    {service.type === 'design' && <PenTool size={24} />}
                    {service.type === 'dev' && <Code2 size={24} />}
                    {service.type === 'seo' && <Share2 size={24} />}
                  </div>
                </div>
                <p className="text-sm text-[#999999] mb-7">
                  {service.description}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-white">
                  {service.projectsCount}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SKILLS */}
      <section id="skills" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <Shapes size={13} />
            <span>MY SKILLS</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-10">
            My <span className="text-[#28E98C]">Advantages</span>
          </h2>
        </Reveal>

        <div className="gsap-stagger-group grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {SKILLS_DATA.map((skill, idx) => {
            const Icon = skill.badge;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="gsap-stagger-item group flex flex-col items-center"
              >
                <div className="relative w-full aspect-square max-w-[145px] rounded-[36px] bg-[#1A1A1A]/80 border border-[#2E2E2E] group-hover:border-[#28E98C] group-hover:bg-[#28E98C]/[0.04] group-hover:shadow-[0_0_25px_rgba(40,233,140,0.12)] flex flex-col items-center justify-center gap-3 transition-all duration-300">
                  <span
                    className="text-5xl transition-transform duration-300 group-hover:scale-110"
                    style={{ color: skill.color }}
                  >
                    <Icon />
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium text-neutral-300 group-hover:text-white transition-colors">
                  {skill.name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 6. PORTFOLIO (Click any card -> React Router /project/:id) */}
      <section id="portfolio" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <LayoutGrid size={13} />
            <span>PORTFOLIO</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-10">
            Featured <span className="text-[#28E98C]">Projects</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.1}
              className={project.spanFull ? 'md:col-span-2' : ''}
            >
              <Link to={`/project/${project.id}`} className="group block">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative rounded-[28px] overflow-hidden h-[320px] sm:h-[370px] mb-5 border border-[#333333] group-hover:border-[#28E98C] transition"
                  style={{ backgroundColor: project.bgColor }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="gsap-parallax w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500"
                  />
                  {/* Bottom-Left White Pill Tags */}
                  <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full text-xs font-medium bg-white text-black group-hover:bg-[#1F1F1F] group-hover:text-white transition"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
                <h3 className="text-xl sm:text-2xl font-normal text-white group-hover:underline">
                  {project.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
};