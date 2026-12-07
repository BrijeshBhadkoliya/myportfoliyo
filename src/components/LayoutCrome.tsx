import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  User,
  Briefcase,
  Layers,
  Shapes,
  LayoutGrid,
  FileText,
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

interface LayoutChromeProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'introduce', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'resume', icon: Briefcase, label: 'Experience' },
  { id: 'services', icon: Layers, label: 'Services' },
  { id: 'skills', icon: Shapes, label: 'Stack' },
  { id: 'portfolio', icon: LayoutGrid, label: 'Projects' },
  { id: 'resume-download', icon: FileText, label: 'Resume' },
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
      {/* Left Fixed Profile Card */}
      <aside className="lg:fixed lg:left-8 xl:left-12 lg:top-1/2 lg:-translate-y-1/2 lg:w-[340px] p-5 lg:p-0 z-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="border border-[#2A2A2A] rounded-[24px] p-7 bg-[#161616]/95 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
        >
          {/* Top Status + Location */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E1E1E] border border-[#2C2C2C] text-xs text-[#D4D4D4]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#28E98C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28E98C]" />
              </span>
              Open to work
            </span>

            <span className="text-xs text-[#8A8A8A] flex items-center gap-1">
              <MapPin size={12} className="text-[#28E98C]" />
              Surat, IN
            </span>
          </div>

          {/* Portrait */}
          <div className="w-full aspect-[5/5] rounded-[18px] overflow-hidden mb-5 bg-[#222222] border border-[#2A2A2A] group">
            <img
              src="https://res.cloudinary.com/dgteut1q7/image/upload/t_devfoliyo02/Gemini_Generated_Image_ls00wjls00wjls00_i5ezw6.png?auto=format&fit=crop&w=600&q=80"
              alt="Brijesh Bhadkoliya"
              className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:grayscale-0 transition duration-500"
            />
          </div>

          {/* Name & Role (Clean Left Alignment) */}
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              Brijesh Bhadkoliya
            </h2>
            <p className="text-sm text-[#9A9A9A] mt-0.5">
              Backend &amp; API Developer
            </p>
          </div>

          {/* Copyable Email Box */}
          <button
            onClick={handleCopyEmail}
            title="Click to copy email"
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#1D1D1D] border border-[#2A2A2A] hover:border-[#3D3D3D] text-xs text-[#CCCCCC] mb-5 transition cursor-pointer"
          >
            <span className="truncate">bhadkoliyajbrijesh@gmail.com</span>
            {copied ? (
              <span className="inline-flex items-center gap-1 text-[#28E98C] font-medium shrink-0 ml-2">
                <Check size={13} /> Copied
              </span>
            ) : (
              <Copy size={13} className="text-[#777777] shrink-0 ml-2" />
            )}
          </button>

          {/* Social Links */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            <a
              href="https://github.com/BrijeshBhadkoliya"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 rounded-xl border border-[#282828] hover:border-[#3E3E3E] bg-[#1B1B1B] text-xs text-[#BDBDBD] hover:text-white flex items-center justify-center gap-1 transition"
            >
              GitHub <ArrowUpRight size={12} />
            </a>
            <a
              href="https://www.linkedin.com/in/brijesh-bhadkoliya"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 rounded-xl border border-[#282828] hover:border-[#3E3E3E] bg-[#1B1B1B] text-xs text-[#BDBDBD] hover:text-white flex items-center justify-center gap-1 transition"
            >
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a
              href="https://instagram.com/brijesh_bhadkoliya__999"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 rounded-xl border border-[#282828] hover:border-[#3E3E3E] bg-[#1B1B1B] text-xs text-[#BDBDBD] hover:text-white flex items-center justify-center gap-1 transition"
            >
              Social <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Primary CTA */}
          <button
            onClick={() => scrollTo('contact')}
            className="w-full py-3 rounded-xl bg-[#28E98C] hover:bg-[#22d47e] text-[#111111] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Mail size={15} />
            <span>Start a Conversation</span>
          </button>
        </motion.div>
      </aside>

      {/* Right Floating Vertical Navigation Dock */}
      <nav
        aria-label="Section Navigation"
        className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col gap-4 py-5 px-3 rounded-2xl bg-[#161616]/90 backdrop-blur-md border border-[#282828]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              title={item.label}
              className={`group relative p-1.5 rounded-lg transition cursor-pointer ${
                isActive
                  ? 'text-[#28E98C] bg-[#28E98C]/10'
                  : 'text-[#888888] hover:text-white'
              }`}
            >
              <Icon size={17} />
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute right-11 top-1/2 -translate-y-1/2 bg-[#1E1E1E] border border-[#2E2E2E] text-white text-[11px] px-2.5 py-1 rounded-md whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};