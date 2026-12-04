import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  User,
  Briefcase,
  Layers,
  Shapes,
  LayoutGrid,
  MessageSquare,
  Mail,
  Settings,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';

interface LayoutChromeProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'introduce', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'resume', icon: Briefcase, label: 'Resume' },
  { id: 'services', icon: Layers, label: 'Services' },
  { id: 'skills', icon: Shapes, label: 'Skills' },
  { id: 'portfolio', icon: LayoutGrid, label: 'Portfolio' },
  { id: 'testimonial', icon: MessageSquare, label: 'Testimonial' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

export const LayoutChrome: React.FC<LayoutChromeProps> = ({ activeSection }) => {
  const [copied, setCopied] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bhadkoliyajbrijesh@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Top-Left Settings Gear Icon */}
      <motion.button
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.3 }}
        aria-label="Settings"
        className="fixed top-6 left-3 z-40 w-8 h-8 rounded bg-[#262626] border border-[#333333] flex items-center justify-center text-[#999999] hover:text-white cursor-pointer"
      >
        <Settings size={15} />
      </motion.button>

      {/* Left Fixed Profile Card */}
      <aside className="lg:fixed lg:left-6 xl:left-10 lg:top-1/2 lg:-translate-y-1/2 lg:w-[350px] p-5 lg:p-0 z-20">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="border border-[#333333] hover:border-[#484848] rounded-[30px] p-7 bg-[#1F1F1F] transition-colors"
        >
          {/* Header Row */}
          <div className="flex items-start justify-between ">
            <div className="flex items-start gap-1">
              <span className="text-3xl font-bold tracking-tight text-white">
                Brijesh Bhadkoliya
              </span>

            </div>

          </div>
          <p className="text-right text-xl text-white leading-snug max-w-[171px]">
            Backend Developer
          </p>
          {/* Live Availability Status Pill */}
          <div className="flex justify-center mb-5 mt-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#262626] border border-[#333333] text-[15px] text-[#CCCCCC]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#28E98C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28E98C]"></span>
              </span>
              Available for Freelance Work
            </span>
          </div>

          {/* Grayscale Portrait */}
          <div className="w-full aspect-square max-w-[225px] mx-auto rounded-[25px] overflow-hidden mb-5 bg-[#2A2A2A] group">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
              alt="Drake"
              className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition duration-500"
            />
          </div>

          {/* Email (with 1-Click Copy) & Location */}
          <div className="text-center mb-4">
            <button
              onClick={handleCopyEmail}
              title="Click to copy email"
              className="inline-flex items-center justify-center gap-2 text-base text-white hover:text-[#28E98C] transition mb-1 cursor-pointer"
            >
              <span>bhadkoliyajbrijesh@gmail.com</span>
              {copied ? (
                <Check size={14} className="text-[#28E98C]" />
              ) : (
                <Copy size={13} className="text-[#999999]" />
              )}
            </button>
            <p className="text-sm text-[#CCCCCC] flex items-center justify-center gap-1.5">
              <MapPin size={13} className="text-[#28E98C]" />
              <span>Gujarat, India</span>
            </p>
          </div>

          {/* Extra Quick Info Pills */}
          {/* <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5">
            {['UI/UX Design', 'Full-Stack', 'UTC-8'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider text-[#999999] border border-[#333333]"
              >
                {tag}
              </span>
            ))}
          </div> */}

          {/* Copyright */}
          {/* <p className="text-center text-[11px] text-[#777777] mb-5">
            © 2026 Drake. All Rights Reserved
          </p> */}

          {/* 4 Social Buttons */}
          <div className="flex items-center justify-center gap-2.5 mb-6">
            {/* Twitter */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://twitter.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-[#999999] hover:text-[#28E98C] hover:border-[#28E98C] transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 5.8a8.49 8.49 0
                 0 1-2.36.64 4.13 4.13 0 0 0 1.81-2.27 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.64 11.64 0 0 1-8.45-4.29 4.16 4.16 0 0 0-.55 2.07 4.09 4.09 0 0 0 1.82 3.41 4.05 4.05 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.84A8.22 8.22 0 0 1 2 18.34a11.57 11.57 0 0 0 6.29 1.85A11.59 11.59 0 0 0 20 8.45v-.53A8.43 8.43 0 0 0 22 5.8Z"/>
              </svg>
            </motion.a>

            {/* Dribbble */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://dribbble.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dribbble"
              className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-[#999999] hover:text-[#28E98C] hover:border-[#28E98C] transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
                <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
                <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
              </svg>
            </motion.a>

            {/* Instagram */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://instagram.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-[#999999] hover:text-[#28E98C] hover:border-[#28E98C] transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </motion.a>

            {/* GitHub */}
            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-[#333333] flex items-center justify-center text-[#999999] hover:text-[#28E98C] hover:border-[#28E98C] transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
              </svg>
            </motion.a>
          </div>

          {/* HIRE ME! Green Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => scrollTo('contact')}
            className="w-full py-3.5 rounded-full bg-[#28E98C] hover:bg-transparent text-black hover:text-[#28E98C] border border-[#28E98C] font-medium text-sm flex items-center justify-center gap-2.5 transition cursor-pointer"
          >
            <Mail size={16} />
            <span>HIRE ME!</span>
          </motion.button>
        </motion.div>
      </aside>

      {/* Right Floating Vertical Navigation Dock */}
      <motion.nav
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Section Navigation"
        className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col gap-5 py-6 px-3.5 rounded-full bg-[#1F1F1F] border border-[#333333]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              title={item.label}
              className={`group relative p-1 transition cursor-pointer ${isActive
                ? 'text-[#28E98C]'
                : 'text-[#999999] hover:text-white'
                }`} >
              <Icon size={18} />
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute right-10 top-1/2 -translate-y-1/2 bg-[#2A2A2A] border border-[#333333] text-white text-[11px] px-2.5 py-1 rounded-md whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </motion.nav>
    </>
  );
};