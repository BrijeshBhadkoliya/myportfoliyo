import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Reveal } from './Reveal';

export const TestimonialSection: React.FC = () => {
  const resumeUrl = '/Brijesh_Bhadkoliya_Resume.pdf';

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Brijesh_Bhadkoliya_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume-download" className="py-20">
      <Reveal>
        <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
          <FileText size={13} />
          <span>CURRICULUM VITAE</span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-12">
          Download My <span className="text-[#28E98C]">Curriculum Vitae</span>
        </h2>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="border border-[#333333] hover:border-[#28E98C]/60 rounded-[30px] p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-8 transition">
          <div className="max-w-md">
            <h3 className="text-xl sm:text-2xl font-normal text-white mb-3">
              Backend Developer &amp; API Architect
            </h3>
            <p className="text-sm text-[#999999] leading-relaxed">
              Detailed overview of my experience in Node.js, Express.js, TypeScript, scalable SQL/NoSQL architectures, and SaaS systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDownload}
              className="inline-flex items-center gap-2.5 bg-[#28E98C] text-black font-medium text-xs uppercase tracking-wider px-7 py-4 rounded-full hover:bg-[#22d17d] transition cursor-pointer"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#333333] hover:border-[#28E98C] text-white hover:text-[#28E98C] text-xs uppercase tracking-wider px-6 py-4 rounded-full transition"
            >
              <ExternalLink size={15} />
              <span>Preview</span>
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};