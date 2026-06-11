import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Award, Sparkles, Star, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CoachingFlyerPoster } from './ResultsGallery';

interface ResultFlyer {
  id: string;
  url: string;
  title: string;
  score: string;
  studentName: string;
  category: 'JEE' | 'NEET' | 'BOARD';
  details: string;
  remarks: string;
  rollNumber?: string;
}

const HOME_FLYERS_BASE: Omit<ResultFlyer, 'url'>[] = [
  {
    id: 'flyer-1',
    title: 'IIT-JEE Mains 2026 Topper',
    score: '99.59% April / 98.46% Jan',
    studentName: 'Lokesh Yadav',
    category: 'JEE',
    details: 'S/O Mr. Yadram Yadav, Resident of Neemuchana, Bansur.',
    remarks: 'AIR 1481 - Continuous high-level progress and multi-attempt success record.'
  },
  {
    id: 'flyer-6',
    title: 'NEET UG National Results',
    score: '51 out of 53 Qualified (96%+ Success)',
    studentName: 'Suryapal, Romil & Team',
    category: 'NEET',
    details: 'Featuring Suryapal Yadav (AIR 2655), Romil Mehta (AIR 3388), Arjun Sharma (AIR 3833).',
    remarks: 'Highest selection ratio in Bansur/Kotputli-Behror region. Outstanding medical credentials.'
  },
  {
    id: 'flyer-5',
    title: 'Class 12th Board RBSE Result 2026',
    score: '100% Board Pass Rate (92.00% Peak)',
    studentName: 'Yogita, Neetu & Deepa',
    category: 'BOARD',
    details: 'Yogita Jat (92.00%), Neetu Verma (90.40%), Deepa Surela (90.00%) and 18+ high achievers.',
    remarks: 'Proving that competitive coaching at Gem Classes also scores perfect board percentages.'
  }
];

export default function HomeResultsSlider() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load from localStorage to match uploaded images cleanly
  const [flyers, setFlyers] = useState<ResultFlyer[]>(() => {
    const assetIdMap: Record<string, string> = {
      'flyer-1': 'input_file_0.png',
      'flyer-5': 'input_file_4.png',
      'flyer-6': 'input_file_5.png',
    };

    return HOME_FLYERS_BASE.map(f => {
      const savedUrl = localStorage.getItem(`uploaded_url_${f.id}`);
      if (savedUrl) {
        return { ...f, url: savedUrl } as ResultFlyer;
      }
      const genericFile = assetIdMap[f.id] || `${f.id}.png`;
      return { ...f, url: `/assets/${genericFile}` } as ResultFlyer;
    });
  });

  // Keep flyers state in sync if localstorage is changed externally (effects context)
  useEffect(() => {
    const handleStorageChange = () => {
      const assetIdMap: Record<string, string> = {
        'flyer-1': 'input_file_0.png',
        'flyer-5': 'input_file_4.png',
        'flyer-6': 'input_file_5.png',
      };
      setFlyers(HOME_FLYERS_BASE.map(f => {
        const saved = localStorage.getItem(`uploaded_url_${f.id}`);
        return {
          ...f,
          url: saved ? saved : `/assets/${assetIdMap[f.id] || `${f.id}.png`}`
        } as ResultFlyer;
      }));
    };

    window.addEventListener('storage', handleStorageChange);
    // Interval check as well since same tab localStorage triggers don't always fire storage events in the same document
    const pollTimer = setInterval(handleStorageChange, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollTimer);
    };
  }, []);

  // Set up auto-slide interval
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrent(prev => (prev + 1) % flyers.length);
      }, 5500);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, flyers.length]);

  const handleNext = () => {
    setCurrent(prev => (prev + 1) % flyers.length);
  };

  const handlePrev = () => {
    setCurrent(prev => (prev - 1 + flyers.length) % flyers.length);
  };

  const activeFlyer = flyers[current];

  // Helper check to see if an actual photo has been uploaded for this flyer
  const isUploaded = localStorage.getItem(`uploaded_url_${activeFlyer.id}`) !== null;

  return (
    <div 
      id="home-results-slider-root" 
      className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xl overflow-hidden relative"
    >
      {/* Decorative background visual elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#151A6A]/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Topper context card with custom animated entrance */}
        <div className="col-span-1 lg:col-span-5 space-y-6 flex flex-col justify-center">
          
          <div className="flex items-center gap-2">
            <span className={`text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full text-white shadow-sm flex items-center gap-1.5 ${
              activeFlyer.category === 'JEE' ? 'bg-[#151A6A]' : activeFlyer.category === 'NEET' ? 'bg-emerald-600' : 'bg-amber-600'
            }`}>
              {activeFlyer.category === 'JEE' && <GraduationCap className="h-3.5 w-3.5" />}
              {activeFlyer.category === 'NEET' && <Award className="h-3.5 w-3.5" />}
              {activeFlyer.category === 'BOARD' && <Star className="h-3.5 w-3.5 fill-white" />}
              {activeFlyer.category === 'JEE' ? 'IIT-JEE TOPPER' : activeFlyer.category === 'NEET' ? 'NEET UG EXCEL' : '12th BOARD VERIFIED'}
            </span>
            <span className="text-[9px] bg-red-50 border border-red-100 text-red-650 font-black tracking-wider uppercase px-2 py-0.5 rounded-full animate-pulse">
              Original Flyer Photo
            </span>
          </div>

          <div className="h-[220px] md:h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-slate-850 tracking-tight leading-tight">
                    {activeFlyer.title}
                  </h3>
                  <p className="text-base font-extrabold text-brand-green mt-1">
                    {activeFlyer.studentName}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-semibold italic bg-slate-50 border-l-4 border-[#151A6A] p-3 rounded-r-xl">
                  "{activeFlyer.remarks}"
                </p>

                <p className="text-[11px] text-slate-500 leading-normal">
                  <strong>Location context:</strong> {activeFlyer.details}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls: Play/Pause, slide dots, prev/next */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100 select-none">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition cursor-pointer"
                title={isPlaying ? "Pause auto-rotation" : "Play auto-rotation"}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>

              {/* Progress Dots */}
              <div className="flex gap-2">
                {flyers.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      current === idx ? 'w-6 bg-[#151A6A]' : 'w-2.5 bg-slate-200 hover:bg-slate-350'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-95 flex items-center justify-center transition cursor-pointer"
                aria-label="Previous result flyer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                className="h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-95 flex items-center justify-center transition cursor-pointer"
                aria-label="Next result flyer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Showcase flyer image within customized high-impact frame */}
        <div className="col-span-1 lg:col-span-7 flex justify-center items-center">
          <div className="w-full max-w-[380px] aspect-[4/5] relative bg-slate-100 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full relative"
              >
                {/* Render the original physical flyer photo directly */}
                <div className="w-full h-full bg-slate-950 flex items-center justify-center">
                  <img
                    referrerPolicy="no-referrer"
                    src={activeFlyer.url}
                    alt={activeFlyer.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                {/* Highly styled score indicator tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/85 backdrop-blur-md text-white py-2 px-3 rounded-xl border border-white/10 flex items-center justify-between text-xs font-bold leading-none shadow-lg">
                  <span className="text-[10px] text-zinc-300 font-extrabold uppercase tracking-wide">Achieved Score:</span>
                  <span className="text-[#79D32F] font-black">{activeFlyer.score}</span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

      </div>
    </div>
  );
}
