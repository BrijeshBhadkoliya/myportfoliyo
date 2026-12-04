import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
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

export const PortfolioSections: React.FC = () => {
  return (
    <>
      {/* 1. INTRODUCE (HERO) */}
      <section id="introduce" className="pt-14 lg:pt-20 pb-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-10">
            <Home size={13} />
            <span>INTRODUCE</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-light leading-[1.15] tracking-tight mb-8">
            Say Hi from <span className="text-[#28E98C]">Brijesh</span>, Fullstack
            Devloper
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-[#999999] text-base max-w-md leading-relaxed mb-10">
            I turn complex ideas into fast, reliable web apps, and I love what I do.
            Just simple like that!
          </p>
        </Reveal>

        {/* Rotating Circular MY PROJECTS Badge */}
        <Reveal delay={0.25} className="flex justify-end mb-8 pr-4">
          <motion.a
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            href="#portfolio"
            aria-label="Scroll to Projects"
            className="relative w-36 h-36 rounded-full border border-[#333333] hover:border-[#28E98C] flex items-center justify-center group transition"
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
              className="absolute text-white group-hover:translate-y-1 transition"
            />
          </motion.a>
        </Reveal>

        {/* Stats Row */}
        <Reveal delay={0.3}>
          <div className="grid grid-cols-2 gap-8 max-w-md">
            <div>
              <p className="text-5xl sm:text-6xl font-light text-[#28E98C] mb-3">
                1.3+
              </p>
              <p className="text-xs uppercase tracking-wider text-[#999999] leading-relaxed">
                YEARS OF
                <br />
                EXPERIENCE
              </p>
            </div>
            <div>
              <p className="text-5xl sm:text-6xl font-light text-[#28E98C] mb-3">
                7+
              </p>
              <p className="text-xs uppercase tracking-wider text-[#999999] leading-relaxed">
                PROJECTS COMPLETED ON
                <br />
                CSCODETECH
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. ABOUT */}
      <section id="about" className="py-20">
        <Reveal>
          <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
            <User size={13} />
            <span>ABOUT</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-8">
            Every great product begins with an even{' '}
            <span className="text-[#28E98C]"> better problem to solve.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-[#999999] text-[15px] leading-[1.85] max-w-2xl">
            Since beginning my journey as a developer over a year ago, I&apos;ve
            engineered backend architectures, built real-time systems, and
            collaborated with teams to create scalable web applications for
            business use. I&apos;m quietly confident, naturally curious, and
            perpetually working on improving my chops one coding problem at a time.
          </p>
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
                  className={`absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 rounded-full transition ${idx === 0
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

        <div className="space-y-4">
          {SERVICES_DATA.map((service, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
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
            </Reveal>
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

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {SKILLS_DATA.map((skill, idx) => (
            <Reveal key={idx} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-center group"
              >
                <div className="border border-[#333333] group-hover:border-[#28E98C] rounded-[85px] h-48 flex flex-col items-center justify-center gap-4 mb-4 transition">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: skill.color }}
                  >
                    {skill.badge}
                  </span>
                  <span className="text-3xl font-light text-[#28E98C]">
                    {skill.percentage}%
                  </span>
                </div>
                <p className="text-sm text-white">{skill.name}</p>
              </motion.div>
            </Reveal>
          ))}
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
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500"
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