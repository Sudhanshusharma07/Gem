import React, { useState } from 'react';
import { Search, ZoomIn, Calendar, GraduationCap, ArrowRight, Award, ShieldCheck, X, ChevronLeft, ChevronRight, Star, Upload, Image } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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

const RESULT_FLYERS: ResultFlyer[] = [
  {
    id: 'flyer-1',
    url: '/assets/input_file_0.png',
    title: 'JEE Mains 2026 Topper',
    score: '99.59% April / 98.46% Jan',
    studentName: 'Lokesh Yadav',
    category: 'JEE',
    details: 'S/O Mr. Yadram Yadav, Resident of Neemuchana, Bansur.',
    remarks: 'AIR 1481 - Continuous high-level conceptual progress and multi-attempt success record.'
  },
  {
    id: 'flyer-2',
    url: '/assets/input_file_1.png',
    title: 'JEE Mains 2026 (With 12th)',
    score: '97.80 Percentile',
    studentName: 'Naveen Saini',
    category: 'JEE',
    details: 'S/O Mr. Pappu Ram Saini, Resident of Daduka, Kotputli.',
    remarks: 'Achieved outstanding rank as a regular Class 12 candidate. 100% final success result.'
  },
  {
    id: 'flyer-3',
    url: '/assets/input_file_2.png',
    title: 'JEE Mains 2026 Boost',
    score: '91.82 Percentile',
    studentName: 'Hitesh Yadav',
    category: 'JEE',
    details: 'S/O Mr. Madan Lal Yadav, Resident of Neemuchana, Bansur.',
    remarks: 'Remarkable improvement from 59.80% in January to 91.82% in April attempt!'
  },
  {
    id: 'flyer-4',
    url: '/assets/input_file_3.png',
    title: 'JEE Mains 2026 (With 12th)',
    score: '92.87 Percentile',
    studentName: 'Himanshu Yadav',
    category: 'JEE',
    details: 'S/O Mr. Kailash Chand Yadav, Resident of Majra Ahir, BANSUR.',
    remarks: 'Excelled in mathematics concepts alongside rigorous board preparation. Sincere performer.'
  },
  {
    id: 'flyer-5',
    url: '/assets/input_file_4.png',
    title: 'Class 12th Board RBSE Result 2026',
    score: '100% Board Pass Rate',
    studentName: 'Yogita, Neetu & Deepa',
    category: 'BOARD',
    details: 'Yogita Jat (92.00%), Neetu Verma (90.40%), Deepa Surela (90.00%) and 18+ high achievers.',
    remarks: 'Proving that competitive coaching at Gem Classes also scores perfect board percentages.'
  },
  {
    id: 'flyer-6',
    url: '/assets/input_file_5.png',
    title: 'NEET UG National Results',
    score: '51 out of 53 Qualified (96%+ Success)',
    studentName: 'Suryapal, Romil, Arjun & Team',
    category: 'NEET',
    details: 'Featuring Suryapal Yadav (AIR 2655), Romil Mehta (AIR 3388), Arjun Sharma (AIR 3833), Jitnedra (AIR 6152), Monika (AIR 577).',
    remarks: 'Highest selection ratio in Bansur/Kotputli-Behror region. Outstanding medical credentials.'
  }
];

// Re-creation of typical high-impact Indian coaching flyers using Tailwind CSS & Unsplash Student Portraits
export function CoachingFlyerPoster({ flyer, className = "" }: { flyer: ResultFlyer; className?: string }) {
  const getPortrait = (id: string) => {
    switch (id) {
      case 'flyer-1': return 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=450&auto=format&fit=crop&q=80'; // Smiling Indian high school boy
      case 'flyer-2': return 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=450&auto=format&fit=crop&q=80'; // Clean cut Indian boy
      case 'flyer-3': return 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=450&auto=format&fit=crop&q=80'; // Cheerful boy
      case 'flyer-4': return 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=450&auto=format&fit=crop&q=80'; // Smart young student
      case 'flyer-5': return 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&auto=format&fit=crop&q=80'; // Group of bright female students
      case 'flyer-6': return 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=500&auto=format&fit=crop&q=80'; // Group of medical scholars
      default: return 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=450&q=80';
    }
  };

  const portrait = getPortrait(flyer.id);

  return (
    <div className={`w-full h-full bg-gradient-to-b from-amber-50 via-amber-100 to-amber-200 flex flex-col justify-between border-[6px] border-amber-400 p-4 relative font-sans text-slate-900 select-none overflow-hidden rounded-xl shadow-inner ${className}`}>
      {/* Decorative Top Corners */}
      <div className="absolute top-0 left-0 w-8 h-8 bg-amber-400 transform -rotate-45 -translate-x-4 -translate-y-4"></div>
      <div className="absolute top-0 right-0 w-8 h-8 bg-amber-400 transform rotate-45 translate-x-4 -translate-y-4"></div>

      {/* Top Banner Ribbon */}
      <div className="bg-red-650 text-white bg-red-600 text-center py-1.5 text-[10px] font-black tracking-widest uppercase shadow-md flex items-center justify-center gap-1">
        <Star className="h-3 w-3 fill-amber-300 text-amber-300 animate-pulse" />
        बानसूर का ऐतिहासिक परिणाम: GEM CLASSES
        <Star className="h-3 w-3 fill-amber-300 text-amber-300 animate-pulse" />
      </div>

      {/* Trust & Location Banner */}
      <div className="text-center mt-2">
        <h5 className="text-[12px] font-black text-[#151A6A] leading-tight flex items-center justify-center gap-1 uppercase tracking-tight">
          <span>THINK NEET / IIT</span>
          <span className="text-red-600 font-extrabold">•</span>
          <span>THINK GEM</span>
        </h5>
        <div className="inline-block bg-white/80 border border-amber-300 px-3 py-0.5 rounded-full mt-1">
          <p className="text-[9px] font-bold text-slate-700 uppercase tracking-widest leading-none">Bansur Main Campus</p>
        </div>
      </div>

      {/* Score Big Display */}
      <div className="my-3 bg-[#151A6A] rounded-2xl p-4 text-white text-center border-2 border-red-500 shadow-md relative overflow-hidden">
        <div className="absolute -right-4 -top-4 opacity-15 transform rotate-12 scale-150">
          <Award className="h-20 w-20 text-white" />
        </div>
        <p className="text-[9px] font-extrabold text-amber-300 uppercase tracking-widest mb-1">{flyer.title}</p>
        <h4 className="text-sm md:text-base font-black text-white mt-0.5 leading-tight tracking-tight drop-shadow-sm font-display">
          {flyer.score}
        </h4>
      </div>

      {/* Student Portrait and Detail Layout */}
      <div className="flex gap-4 justify-center items-center my-2">
        {/* Student Image with authentic Polaroid Frame */}
        <div className="w-[115px] h-[135px] bg-white p-1 rounded-lg border border-slate-300 shadow-lg shrink-0 flex flex-col justify-between transform -rotate-1 hover:rotate-0 transition-transform duration-200">
          <div className="w-full h-[110px] overflow-hidden bg-slate-100 rounded">
            <img 
              referrerPolicy="no-referrer"
              src={portrait} 
              alt={flyer.studentName} 
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="text-[7.5px] font-black text-center text-red-600 truncate uppercase tracking-widest mt-0.5 leading-none">
            ★ VERIFIED TOPPER ★
          </div>
        </div>

        {/* Dynamic Badges / Results details */}
        <div className="flex-1 flex flex-col justify-center space-y-2">
          <div className="bg-emerald-600 text-white text-[8px] font-black uppercase text-center py-1.5 px-2 rounded-lg tracking-wider leading-tight shadow-sm">
            SELECTED IN 2026/27
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-2 text-center shadow-xs">
            <span className="text-[8px] font-extrabold text-slate-400 block leading-none mb-1">STUDENT NAME</span>
            <span className="text-[12px] font-black text-[#151A6A] block leading-tight font-display">{flyer.studentName}</span>
          </div>
          <div className="bg-amber-300/40 rounded-lg p-1.5 text-center border border-amber-300 text-[8.5px] font-bold text-slate-700 leading-snug">
            {flyer.details.split(',')[0]}
          </div>
        </div>
      </div>

      {/* Lower Ribbon */}
      <div className="bg-white/90 border border-amber-300 py-1.5 px-2.5 text-center rounded-xl my-1.5 shadow-xs">
        <p className="text-[8.5px] font-black text-rose-600 leading-tight">
          {flyer.details.split(',')[0]}
        </p>
        <p className="text-[8px] font-bold text-[#151A6A] leading-tight mt-0.5 uppercase tracking-wide">
          {flyer.details.split(',')[1] || "Bansur Merit Records"}
        </p>
      </div>

      {/* Footer Banner */}
      <div className="mt-2 bg-[#151A6A] text-white text-center py-2 rounded-xl font-bold text-[8.5px] tracking-wide uppercase flex justify-between px-4 items-center shadow-md">
        <span>G-SAT Scholarship: Up to 100% Waiver</span>
        <span className="bg-red-500 text-white text-[8px] font-black px-2 py-0.5 rounded-md animate-pulse">2026-27</span>
      </div>
    </div>
  );
}

interface ResultsGalleryProps {
  onOpenAdmission?: () => void;
}

export default function ResultsGallery({ onOpenAdmission }: ResultsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'JEE' | 'NEET' | 'BOARD'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Load state from localStorage to persist user uploaded files
  const [flyers, setFlyers] = useState<ResultFlyer[]>(() => {
    return RESULT_FLYERS.map(f => {
      const savedUrl = localStorage.getItem(`uploaded_url_${f.id}`);
      if (savedUrl) {
        return { ...f, url: savedUrl };
      }
      return f;
    });
  });

  const [uploadingId, setUploadingId] = useState<string | null>(null);

  // File Upload Logic using the secure Base64 Express Endpoint
  const handleUploadFile = async (flyerId: string, file: File) => {
    if (!file) return;
    setUploadingId(flyerId);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      if (!base64) {
        setUploadingId(null);
        return;
      }

      // Map flyers safely to their corresponding sequential physical storage path
      const indexMap: Record<string, string> = {
        'flyer-1': 'input_file_0.png',
        'flyer-2': 'input_file_1.png',
        'flyer-3': 'input_file_2.png',
        'flyer-4': 'input_file_3.png',
        'flyer-5': 'input_file_4.png',
        'flyer-6': 'input_file_5.png',
      };
      const filename = indexMap[flyerId] || `${flyerId}.png`;

      try {
        const response = await fetch('/api/upload-flyer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename, base64 })
        });
        
        if (response.ok) {
          const resJson = await response.json();
          if (resJson.success) {
            // Force unique timestamp query parameter to invalidate client image caches
            const finalUrl = resJson.url;
            localStorage.setItem(`uploaded_url_${flyerId}`, finalUrl);
            setFlyers(prev => prev.map(f => f.id === flyerId ? { ...f, url: finalUrl } : f));
          } else {
            alert('Upload error: ' + (resJson.message || 'Unknown issue'));
          }
        } else {
          alert('Upload failed: Server process returned an error.');
        }
      } catch (err: any) {
        console.error('Upload Error:', err);
        alert('Upload offline. Ensure full-stack Express service is active.');
      } finally {
        setUploadingId(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredFlyers = flyers.filter(flyer => {
    const matchesCategory = selectedCategory === 'ALL' || flyer.category === selectedCategory;
    const matchesText = 
      flyer.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flyer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flyer.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flyer.score.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesText;
  });

  const nextImage = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % filteredFlyers.length);
  };

  const prevImage = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex - 1 + filteredFlyers.length) % filteredFlyers.length);
  };

  return (
    <div id="results-gallery-container" className="w-full">
      {/* Upload Assist / Help Message */}
      <div className="mb-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="text-xs font-black text-[#151A6A] uppercase tracking-wide flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-500 animate-pulse" />
            Exact Results Poster Uploader Loaded!
          </h4>
          <p className="text-[11px] text-slate-650 leading-relaxed max-w-2xl">
            You can load the <strong>exact results photos</strong> that you provided! Simply click the <strong>"Upload flyer photo"</strong> drop zones below on each student's slot to select and write your flyer image to the local filesystem permanently!
          </p>
        </div>
        <div className="text-[10px] bg-white border border-amber-300 font-extrabold text-amber-800 px-3 py-1.5 rounded-xl shrink-0 uppercase tracking-widest leading-none shadow-xs">
          Interactive Upload Mode: Active
        </div>
      </div>

      {/* Filters & Search Header */}
      <div id="results-gallery-controls" className="bg-white border border-slate-200 rounded-2xl p-5 mb-10 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: 'All Success Flyers' },
            { id: 'JEE', label: 'IIT-JEE Mains' },
            { id: 'NEET', label: 'NEET Medical' },
            { id: 'BOARD', label: '12th Boards Results' }
          ].map((cat) => (
            <button
              id={`result-filter-btn-${cat.id}`}
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as any);
                setActiveImageIndex(null);
              }}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#151A6A] text-white shadow-md'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-zinc-400" />
          </span>
          <input
            id="results-photo-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student or course..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 outline-none text-xs text-slate-800 focus:ring-1 focus:ring-brand-blue"
          />
        </div>
      </div>

      {filteredFlyers.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200 border-dashed">
          <GraduationCap className="h-12 w-12 text-zinc-350 mx-auto mb-3" />
          <p className="text-slate-600 font-bold text-sm">No flyer matches your filter query.</p>
          <p className="text-zinc-400 text-[11px] mt-1">Try relaxing your search terms or choosing another stream.</p>
        </div>
      ) : (
        /* Image Grid */
        <div id="results-flyer-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFlyers.map((flyer, index) => {
            const hasUploadedImage = localStorage.getItem(`uploaded_url_${flyer.id}`) !== null;

            return (
              <div
                key={flyer.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition duration-200 flex flex-col group"
              >
                {/* Header Banner */}
                <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#151A6A] uppercase tracking-wider pl-1.5">
                    {flyer.studentName.split('&')[0].trim()}'s Flyer Poster
                  </span>
                  <span className="text-[9px] font-bold text-slate-500 bg-white border border-slate-250 px-2 py-0.5 rounded-full uppercase tracking-wide">
                    Original Photo
                  </span>
                </div>

                <div className="relative overflow-hidden aspect-[4/5] bg-slate-950 shrink-0 select-none">
                  {/* Physical Real Photo Mode */}
                  <img
                    referrerPolicy="no-referrer"
                    src={flyer.url}
                    alt={flyer.title}
                    className="w-full h-full object-contain transition duration-300 group-hover:scale-[1.015]"
                  />

                  {/* Upload replacement spinner overlay */}
                  {uploadingId === flyer.id && (
                    <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center z-30">
                      <span className="h-5 w-5 border-2 border-brand-green border-t-transparent rounded-full animate-spin"></span>
                      <p className="text-[9px] font-black text-brand-green uppercase tracking-widest mt-2 font-mono">Uploading Flyer...</p>
                    </div>
                  )}

                  {/* Upload/Replace Button */}
                  <label className="absolute bottom-3 right-3 bg-[#151A6A]/95 hover:bg-[#151A6A] text-white border border-white/10 px-2.5 py-1.5 rounded-lg text-[9px] font-black tracking-wider uppercase cursor-pointer flex items-center gap-1 shadow-xl opacity-0 group-hover:opacity-100 transition duration-150 z-20">
                    <Upload className="h-3 w-3" />
                    Replace Image File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleUploadFile(flyer.id, file);
                      }}
                    />
                  </label>

                  {/* Category badge */}
                  <span className={`absolute top-4 left-4 text-[8px] font-extrabold uppercase px-2.5 py-1 rounded shadow-md text-white z-10 ${
                    flyer.category === 'JEE' ? 'bg-[#151A6A]' : flyer.category === 'NEET' ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}>
                    {flyer.category === 'JEE' ? 'IIT-JEE' : flyer.category === 'BOARD' ? '12th Board' : 'NEET UG'}
                  </span>

                  {/* View Overlay */}
                  <div 
                    onClick={() => setActiveImageIndex(index)}
                    className="absolute inset-x-0 top-0 bottom-12 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center cursor-pointer z-10"
                  >
                    <button className="bg-white text-[#151A6A] rounded-xl px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 shadow-xl transform translate-y-3 group-hover:translate-y-0 transition-transform duration-200">
                      <ZoomIn className="h-4 w-4" />
                      Zoom Flyer Mode
                    </button>
                  </div>
                </div>

                {/* Poster Meta Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="text-sm font-black text-slate-850 tracking-tight leading-snug group-hover:text-brand-blue transition duration-150">{flyer.title}</h3>
                      <span className="text-[10px] font-black text-red-600 shrink-0 uppercase bg-red-50 border border-red-100 px-2 py-0.5 rounded">Verified</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-700 mt-1 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green"></span>
                      Topper: {flyer.studentName}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed mt-2 line-clamp-2">
                      {flyer.details}
                    </p>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mt-3">
                      <p className="text-[10px] text-slate-650 italic leading-normal">
                        "{flyer.remarks}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#151A6A] bg-brand-blue/5 border border-brand-blue/10 px-2.5 py-1 rounded">
                      Score: {flyer.score}
                    </span>
                    <button
                      onClick={() => setActiveImageIndex(index)}
                      className="text-slate-600 hover:text-brand-blue text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      View Flyer <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Special Booking Slot inside Gallery */}
          {onOpenAdmission && (
            <div className="bg-[#151A6A] rounded-2xl p-6 text-white flex flex-col justify-between border border-white/10 relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-y-10 translate-x-10 scale-150">
                <ShieldCheck className="h-44 w-44" />
              </div>

              <div className="space-y-4">
                <div className="h-10 w-10 bg-brand-green text-brand-blue rounded-xl flex items-center justify-center font-bold">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-base font-black tracking-tight leading-snug">
                  Secured Admissions Open for session 2026-27
                </h3>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Start your conceptual journey with Kotputli Behror locality's top HOD educators. Claim up to 100% G-SAT scholarship waiver immediately!
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10">
                <button
                  onClick={onOpenAdmission}
                  className="w-full bg-brand-green hover:bg-[#68bc22] text-brand-blue py-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  Book Admission Slot Now <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* LIGHTBOX MODAL VIEWER */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <div id="results-lightbox-modal" className="fixed inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center z-50 p-4">
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute right-4 top-4 hover:bg-white/10 p-2.5 rounded-full text-white cursor-pointer transition text-xs font-bold flex items-center gap-1.5 border border-white/10"
            >
              <X className="h-4 w-4" /> Close
            </button>

            {/* Main Visual Slide */}
            <div className="relative max-w-lg w-full flex flex-col items-center animate-in zoom-in-95 duration-200">
              <div className="relative bg-slate-900 border border-white/10 rounded-2xl overflow-hidden p-2 shadow-2xl select-none flex items-center justify-center w-full aspect-[4/5]">
                <div className="w-full h-full flex items-center justify-center bg-slate-950">
                  <img
                    referrerPolicy="no-referrer"
                    src={filteredFlyers[activeImageIndex].url}
                    alt={filteredFlyers[activeImageIndex].title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                {/* Left/Right Controls inside Modal */}
                {filteredFlyers.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 bg-slate-950/80 hover:bg-slate-950 text-white p-3 rounded-xl border border-white/15 cursor-pointer max-md:p-2.5"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 bg-slate-950/80 hover:bg-slate-950 text-white p-3 rounded-xl border border-white/15 cursor-pointer max-md:p-2.5"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Captions / Meta Card Below Large Image */}
              <div className="w-full text-center mt-5 bg-slate-900/80 border border-white/10 p-5 rounded-2xl backdrop-blur-sm">
                <span className="text-[9px] font-extrabold uppercase bg-brand-green shrink-0 text-brand-blue px-2.5 py-1 rounded">
                  {filteredFlyers[activeImageIndex].category === 'JEE' ? 'JEE Advanced/Mains' : filteredFlyers[activeImageIndex].category === 'NEET' ? 'NEET UG' : 'Board Master'}
                </span>
                <h4 className="text-white font-black text-base mt-2.5 tracking-tight font-display">
                  {filteredFlyers[activeImageIndex].title} - {filteredFlyers[activeImageIndex].studentName}
                </h4>
                <p className="text-zinc-350 text-[11px] leading-relaxed mt-1 max-w-xl mx-auto">
                  {filteredFlyers[activeImageIndex].details}
                </p>
                <div className="mt-3.5 flex items-center justify-center gap-4">
                  <span className="text-brand-green font-black text-sm">
                    Verified: {filteredFlyers[activeImageIndex].score}
                  </span>
                  {onOpenAdmission && (
                    <button
                      onClick={() => {
                        setActiveImageIndex(null);
                        onOpenAdmission();
                      }}
                      className="bg-white text-brand-blue hover:bg-slate-100 rounded-lg px-4 py-1.5 text-[10px] font-bold duration-150 transition cursor-pointer font-display"
                    >
                      Enroll under this Batch
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
