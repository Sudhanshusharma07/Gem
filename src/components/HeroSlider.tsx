/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Star, Award, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Slide {
  id: number;
  bgGrad: string;
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  highlight: string;
  subtitle: string;
  primaryCTA: string;
  secCTA: string;
  image: string;
}

interface HeroSliderProps {
  onRegisterClick: () => void;
  onExploreCoursesClick: () => void;
  onGSatBookingClick: () => void;
}

export default function HeroSlider({ onRegisterClick, onExploreCoursesClick, onGSatBookingClick }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  const slides: Slide[] = [
    {
      id: 1,
      bgGrad: 'from-brand-blue to-teal-900',
      badge: 'ADMISSIONS OPEN FOR 2026-2027',
      badgeIcon: <GraduationCap className="h-4.5 w-4.5 text-brand-green mr-1.5" />,
      title: 'Ignite Your Path to India’s Elite',
      highlight: 'Engineering & Medical Institutes',
      subtitle: 'Premium physical cohort classrooms and hyper-structured test modules engineered by veteran HODs of Kotputli Behror locality.',
      primaryCTA: 'Enroll in Classrooms',
      secCTA: 'Explore JEE/NEET Batches',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 2,
      bgGrad: 'from-slate-900 to-brand-blue',
      badge: '90% TUITION SCHOLARSHIPS AVAILABLE',
      badgeIcon: <Award className="h-4.5 w-4.5 text-brand-green mr-1.5" />,
      title: 'Crack the G-SAT National Scholarship',
      highlight: 'Test this Sunday',
      subtitle: 'Measure your analytical aptitude against top candidates nationwide and earn up to 90% direct admission fee waivers! Free registration.',
      primaryCTA: 'Book G-SAT Testing Slot',
      secCTA: 'Download Sample Papers',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNext = () => {
    setCurrent(prev => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[current];

  return (
    <div id="hero-slider-stage" className="relative w-full h-[620px] md:h-[540px] bg-brand-blue overflow-hidden select-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`absolute inset-0 bg-gradient-to-r ${currentSlide.bgGrad} flex items-center`}
        >
          {/* Wave Background Pattern Decoration */}
          <div className="absolute inset-0 opacity-15 overflow-hidden z-0">
            <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto">
              <path fill="#79D32F" fillOpacity="0.3" d="M0,224L60,192C120,160,240,96,360,90.7C480,85,600,139,720,181.3C840,224,960,256,1080,245.3C1200,235,1320,181,1380,154.7L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            {/* Slide Content Column */}
            <div className="col-span-1 md:col-span-7 flex flex-col text-white">
              <motion.div
                initial={{ transform: 'translateY(15px)', opacity: 0 }}
                animate={{ transform: 'translateY(0)', opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="flex items-center self-start bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-brand-green tracking-wide mb-6"
              >
                {currentSlide.badgeIcon}
                {currentSlide.badge}
              </motion.div>

              <motion.h1
                initial={{ transform: 'translateY(25px)', opacity: 0 }}
                animate={{ transform: 'translateY(0)', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight leading-tight"
              >
                {currentSlide.title} <br className="hidden sm:inline" />
                <span className="text-[#79D32F]">
                  {currentSlide.highlight}
                </span>
              </motion.h1>

              <motion.p
                initial={{ transform: 'translateY(25px)', opacity: 0 }}
                animate={{ transform: 'translateY(0)', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="text-zinc-300 text-sm md:text-base mt-4 max-w-xl leading-relaxed"
              >
                {currentSlide.subtitle}
              </motion.p>

              <motion.div
                initial={{ transform: 'translateY(25px)', opacity: 0 }}
                animate={{ transform: 'translateY(0)', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="flex flex-wrap gap-4 mt-8"
              >
                <button
                  id={`hero-primary-cta-${currentSlide.id}`}
                  onClick={() => {
                    if (currentSlide.id === 2) onGSatBookingClick();
                    else onRegisterClick();
                  }}
                  className="rounded-xl bg-brand-green text-brand-blue font-bold px-6 py-3.5 text-sm hover:scale-[1.02] active:scale-[0.98] transition-all bg-gradient-to-r from-brand-green to-emerald-400 justify-center items-center shadow-lg shadow-brand-green/20 duration-150 cursor-pointer"
                >
                  {currentSlide.primaryCTA}
                </button>
                <button
                  id={`hero-sec-cta-${currentSlide.id}`}
                  onClick={onExploreCoursesClick}
                  className="rounded-xl border border-zinc-500 hover:border-white px-6 py-3.5 text-sm font-semibold hover:bg-white/10 transition justify-center items-center duration-150 cursor-pointer"
                >
                  {currentSlide.secCTA}
                </button>
              </motion.div>
            </div>

            {/* Immersive Image Display Column (Only tablet & desktop) */}
            <div className="col-span-1 md:col-span-5 hidden md:flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative w-full max-w-[390px] h-[340px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <img
                  referrerPolicy="no-referrer"
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover rounded-xl"
                />
                {/* Floating Micro achievement cards inside sliding image */}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Manual Controls */}
      <button
        id="hero-slide-prev"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-black/30 border border-white/10 text-white hover:bg-black/50 duration-150"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <button
        id="hero-slide-next"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-black/30 border border-white/10 text-white hover:bg-black/50 duration-150"
      >
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* Indicator dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((s, index) => (
          <button
            key={s.id}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${index === current ? 'w-8 bg-brand-green' : 'w-2.5 bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
}
