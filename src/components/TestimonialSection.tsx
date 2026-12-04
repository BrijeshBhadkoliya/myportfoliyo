import React, { useState, useEffect } from 'react';
import { MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal } from './Reveal';

interface Review {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Paublo Dybala',
    role: 'CEO of',
    company: 'IBM Global',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    quote:
      '“Drake - A Developer with the creativity, professional and master of code. Much more than what i’m expect. High quality product & flexiable price. Recommended!.”',
  },
  {
    id: 2,
    name: 'Christina Morillo',
    role: 'Product Manager of',
    company: 'Envato',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    quote:
      '“Drake delivered our Framer & React platform ahead of deadline with pixel-perfect accuracy and clean scalable code.”',
  },
  {
    id: 3,
    name: 'Phil Foden',
    role: 'Director of',
    company: 'Invision Studio',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote:
      '“Exceptional design sensibility and communication. Our conversion rate increased immediately after launching the new site.”',
  },
];

export const TestimonialSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    fetch('https://dummyjson.com/comments/1')
      .then((res) => res.json())
      .then((data) => {
        if (data?.body && data?.user?.fullName) {
          setReviews((prev) =>
            prev.map((item, i) =>
              i === 2
                ? {
                    ...item,
                    name: data.user.fullName,
                    quote: `“${data.body} — Exceptional design sensibility and clean code architecture!”`,
                  }
                : item
            )
          );
        }
      })
      .catch(() => {});
  }, []);

  const prevSlide = () =>
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  const nextSlide = () =>
    setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));

  const current = reviews[index];

  return (
    <section id="testimonial" className="py-20">
      <Reveal>
        <div className="inline-flex items-center gap-2.5 border border-[#333333] rounded-full px-5 py-2 text-[11px] uppercase tracking-wider text-white mb-9">
          <MessageSquare size={13} />
          <span>TESTIMONIAL</span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="text-3xl sm:text-5xl font-light leading-[1.2] mb-12">
          Trusted by <span className="text-[#28E98C]">Hundered Clients</span>
        </h2>
      </Reveal>

      {/* Animated Testimonial Card */}
      <Reveal delay={0.15}>
        <div className="border border-[#333333] rounded-[30px] p-8 sm:p-11 mb-9 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-4 mb-8">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-normal text-white">
                    {current.name}
                  </h3>
                  <p className="text-xs text-[#999999]">
                    {current.role}{' '}
                    <span className="text-[#28E98C]">{current.company}</span>
                  </p>
                </div>
              </div>

              <p className="text-lg sm:text-[21px] font-light text-white leading-[1.65] mb-8">
                {current.quote}
              </p>

              <span className="text-[11px] uppercase tracking-wider text-white">
                PROJECT
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>

      {/* Slider Controls (< 1 / 3 >) */}
      <div className="flex items-center gap-4 mb-20">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={prevSlide}
          aria-label="Previous Testimonial"
          className="w-11 h-11 rounded-full border border-[#333333] hover:border-[#28E98C] flex items-center justify-center text-white hover:text-[#28E98C] transition cursor-pointer"
        >
          <ChevronLeft size={18} />
        </motion.button>

        <span className="text-xs text-[#999999]">
          <strong className="text-white font-normal">{index + 1}</strong> /{' '}
          {reviews.length}
        </span>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={nextSlide}
          aria-label="Next Testimonial"
          className="w-11 h-11 rounded-full border border-[#333333] hover:border-[#28E98C] flex items-center justify-center text-white hover:text-[#28E98C] transition cursor-pointer"
        >
          <ChevronRight size={18} />
        </motion.button>
      </div>

      {/* Brands Strip */}
      <Reveal>
        <p className="text-xs uppercase tracking-wider text-white mb-8">
          WORK WITH 60+ BRANDS WORLDWIDE
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center opacity-50">
          {['CHRYSLER', 'L&T', 'MINDTREE', 'US RMIT'].map((brand) => (
            <div
              key={brand}
              className="text-lg font-semibold tracking-widest text-[#999999] hover:text-white transition"
            >
              {brand}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};