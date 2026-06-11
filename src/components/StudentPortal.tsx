/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, FileText, Download, Award, Calendar, BookOpen, Clock, UserCheck, HelpCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import { dataService } from '../data';
import { Student, Result } from '../types';

interface StudentPortalProps {
  student: Student;
  onLogout: () => void;
  onOpenEnrollment: () => void;
}

export default function StudentPortal({ student, onLogout, onOpenEnrollment }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'results' | 'materials'>('overview');
  const [rollQuery, setRollQuery] = useState(student.rollNumber || '');
  const [searchResult, setSearchResult] = useState<Result | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Default study files mocked for student downloads
  const studyMaterials = [
    {
      id: 'mat-1',
      title: 'IIT-JEE High-Yield Electrochemistry Advanced Practice Sheet',
      category: 'Chemistry',
      size: '2.4 MB',
      date: '2026-06-08',
      desc: 'Contains 35 comprehension and matrix-match problems mapping Kotputli Behror locality Chemistry HOD curriculum.'
    },
    {
      id: 'mat-2',
      title: 'NEET Botany Daily Practice Problem (DPP) on Plant Anatomy',
      category: 'Biology',
      size: '1.8 MB',
      date: '2026-06-07',
      desc: 'NCERT line-by-line questions with botanical explanations and high-frequency diagrams.'
    },
    {
      id: 'mat-3',
      title: 'G-SAT Sunday Scholarship Model Mock Paper with Keys',
      category: 'General',
      size: '4.1 MB',
      date: '2026-06-05',
      desc: 'Full length mental ability and foundation mathematics evaluation guidelines.'
    },
    {
      id: 'mat-4',
      title: 'IIT-JEE Physics Advanced Mechanics Circular Motion Derivations Handbooks',
      category: 'Physics',
      size: '3.6 MB',
      date: '2026-05-28',
      desc: 'Formula maps and shortcut systems for tackling variable-radius torque questions.'
    }
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = rollQuery.trim();
    if (!query) return;

    setIsSearching(true);
    setSearchError(null);
    setSearchResult(null);

    try {
      const res = await dataService.searchResult(query);
      setSearchResult(res);
    } catch (err: any) {
      setSearchError('Search failed: Roll number not found in our academic index. Try entering e.g. "GEM202601", "GEM202602", "GEM202603".');
    } finally {
      setIsSearching(false);
    }
  };

  // Pre-load current student result if available and matched on load
  useEffect(() => {
    if (student.rollNumber) {
      dataService.searchResult(student.rollNumber)
        .then(res => setSearchResult(res))
        .catch(() => {});
    }
  }, [student.rollNumber]);

  return (
    <div id="student-portal-container" className="max-w-7xl mx-auto px-6 py-10 selection:bg-brand-green/30 select-none">
      {/* Student Welcome Jumbotron */}
      <div className="bg-[#151A6A] rounded-2xl p-6 md:p-8 text-white relative overflow-hidden mb-8 border border-white/10 shadow-xl">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-20 -translate-y-20">
          <BookOpen className="h-96 w-96 text-white" />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between relative z-10 gap-6">
          <div className="flex items-center space-x-4">
            <div className="h-14 w-14 rounded-full bg-brand-green/20 border-2 border-brand-green flex items-center justify-center text-brand-green text-xl font-black">
              {student.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl md:text-2xl font-black">{student.name}</h1>
                <span className="bg-brand-green/20 border border-brand-green/30 text-brand-green text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Student Active
                </span>
              </div>
              <p className="text-zinc-300 text-xs mt-1 flex flex-wrap gap-x-4">
                <span>Email: <strong className="text-white">{student.email}</strong></span>
                <span>Roll No: <strong className="text-white">{student.rollNumber || 'N/A'}</strong></span>
                <span>Phone: <strong className="text-white">{student.phone}</strong></span>
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={onOpenEnrollment}
              className="rounded-xl bg-brand-green hover:bg-[#5eb51b] text-brand-blue font-extrabold px-4 py-2.5 text-xs uppercase shadow-md shadow-brand-green/10 transition"
            >
              Enroll in New Course
            </button>
            <button
              onClick={onLogout}
              className="rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2.5 text-xs font-bold transition text-zinc-300 hover:text-white"
            >
              Logout Port
            </button>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-200 mb-8 space-x-6">
        {[
          { id: 'overview', label: 'Student Core Overview', icon: <UserCheck className="h-4 w-4 mr-2" /> },
          { id: 'results', label: 'My Report Cards & Results Search', icon: <Award className="h-4 w-4 mr-2" /> },
          { id: 'materials', label: 'Study Modules & Practice Sheets (DPPs)', icon: <FileText className="h-4 w-4 mr-2" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center py-3 px-1 text-xs font-bold border-b-2 transition duration-200 ${
              activeTab === tab.id
                ? 'border-brand-blue text-brand-blue font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Active stats Grid */}
          <div className="col-span-1 md:col-span-8 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3 mb-4">
                My Coaching & Academic Progress
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wide">Target Batch</span>
                    <Clock className="h-4 w-4 text-brand-blue" />
                  </div>
                  <p className="text-sm font-extrabold text-brand-blue mt-2">IIT-JEE 2-Year Pinnacle</p>
                  <p className="text-[10px] text-zinc-400 mt-1">Classroom Section A-1</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wide">Attendance</span>
                    <CheckCircle2 className="h-4 w-4 text-brand-green" />
                  </div>
                  <p className="text-xl font-extrabold text-[#151A6A] mt-2">94.2%</p>
                  <p className="text-[10px] text-green-600 mt-1">Excellent - Above 90% floor</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wide">DPP Submissions</span>
                    <FileText className="h-4 w-4 text-brand-blue" />
                  </div>
                  <p className="text-xl font-extrabold text-[#151A6A] mt-2">18 / 20</p>
                  <p className="text-[10px] text-zinc-400 mt-1">Modules fully annotated</p>
                </div>
              </div>
            </div>

            {/* Timetable schedule cards */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide border-b border-slate-100 pb-3 mb-4">
                Daily Classroom Schedule (offline Campuses)
              </h2>
              <div className="space-y-3">
                {[
                  { time: '08:30 AM - 10:30 AM', subject: 'Physics Mechanics II', instructor: 'Dr. Vivek Swaim', room: 'Amphitheater A' },
                  { time: '10:45 AM - 12:45 PM', subject: 'Organic Catalyst synthesis', instructor: 'Prof. S. R. Chhatwal', room: 'Lab Cohort 4' },
                  { time: '02:00 PM - 04:00 PM', subject: 'Integration & Limits calculus', instructor: 'A. K. Mishra', room: 'Amphitheater A' }
                ].map((sched, index) => (
                  <div key={index} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition duration-150">
                    <div className="flex items-center space-x-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-green"></div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{sched.subject}</h4>
                        <p className="text-[10px] text-zinc-500 mt-0.5">Faculty: {sched.instructor} | Room: {sched.room}</p>
                      </div>
                    </div>
                    <span className="mt-1 sm:mt-0 text-[10px] font-bold text-brand-blue bg-brand-blue/5 border border-brand-blue/15 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {sched.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-4 space-y-8">
            <div className="bg-[#fcfdfa] rounded-2xl border border-brand-green/20 p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-brand-blue uppercase tracking-wider mb-2 flex items-center">
                <Award className="h-4 w-4 text-brand-green mr-1.5" />
                G-SAT Sunday Assessment
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Your online slot for the scholarship eligibility test is tentatively locked. Earn up to a 90% refund offset on your existing year tuition plan.
              </p>
              <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs mb-4">
                <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                  <span>Exam Type:</span>
                  <strong className="text-slate-800">G-SAT Mock</strong>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                  <span>Slot Time:</span>
                  <strong className="text-slate-800">10:00 AM, Sun</strong>
                </div>
                <div className="flex justify-between py-1 text-slate-600">
                  <span>Format:</span>
                  <strong className="text-slate-800">CBT (Computer Based)</strong>
                </div>
              </div>
              <button
                onClick={() => {
                  alert("G-SAT scholarship ticket downloaded! Bring this to the testing desk.");
                }}
                className="w-full bg-brand-blue hover:bg-brand-blue-hover text-white py-2.5 text-xs font-bold rounded-lg transition"
              >
                Download Admit Ticket
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-3">Academic Counseling</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Confused about JEE Main attempt planning or NEET botany study order? Click the counselor icon in the bottom right to start a secure real-time query session!
              </p>
              <div className="flex items-center space-x-2 text-brand-blue font-bold text-xs">
                <span>Start AI Chat Now</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Tab (Search by Roll Number) */}
      {activeTab === 'results' && (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-2xl mx-auto">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 mb-5 flex items-center justify-between">
              <span>National Entrance result Search</span>
              <Award className="h-4.5 w-4.5 text-brand-green" />
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Enter any roll number registered with our competitive exam testing system (e.g. <strong>GEM202601</strong>, <strong>GEM202602</strong>, <strong>GEM202603</strong>) to fetch complete score breakdowns and ranks certified by the Academic Dean.
            </p>

            <form onSubmit={handleSearch} className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={rollQuery}
                  onChange={e => setRollQuery(e.target.value)}
                  placeholder="Enter Student Roll Number (e.g., GEM202601)"
                  className="w-full pl-9 pr-3 py-3 border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent bg-slate-50"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-brand-blue hover:bg-brand-blue-hover text-white px-5 rounded-lg text-xs font-bold transition flex items-center cursor-pointer"
              >
                {isSearching ? 'Fetching...' : 'Query Code'}
              </button>
            </form>

            {searchError && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs leading-relaxed">
                {searchError}
              </div>
            )}

            {/* Display queried result scorecard */}
            {searchResult && (
              <div className="bg-[#fcfdfa] border border-brand-green/20 rounded-xl p-5 mt-6 animate-in fade-in duration-150">
                <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
                  <div>
                    <h4 className="text-xs font-extrabold text-brand-blue uppercase">GEM Performance Certificate</h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Roll Token: {searchResult.rollNumber}</p>
                  </div>
                  <span className="bg-brand-green/10 border border-brand-green/30 px-3 py-1 rounded-full text-[10px] font-bold text-brand-blue uppercase tracking-wider">
                    {searchResult.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs mb-4">
                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                    <span className="text-[9px] text-zinc-400 font-bold uppercase block">Student Name</span>
                    <strong className="text-slate-800 text-sm mt-0.5 block">{searchResult.name}</strong>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                    <span className="text-[9px] text-zinc-400 font-bold uppercase block">Exam Stream</span>
                    <strong className="text-slate-800 text-sm mt-0.5 block">{searchResult.exam}</strong>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                    <span className="text-[9px] text-zinc-400 font-bold uppercase block">Exam Score / Percentile</span>
                    <strong className="text-brand-blue font-extrabold text-sm mt-0.5 block">{searchResult.score}</strong>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                    <span className="text-[9px] text-zinc-400 font-bold uppercase block">All-India Rank</span>
                    <strong className="text-brand-green font-extrabold text-lg mt-0.5 block">{searchResult.rank}</strong>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 mt-2 text-center pb-1">
                  Verified against original NEET/JEE scorecard hashes | GEM Examinations Controller
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Materials and DPPs Tab */}
      {activeTab === 'materials' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-3 mb-6 flex items-center justify-between">
            <span>Academic study Material Vault</span>
            <FileText className="h-4.5 w-4.5 text-brand-green" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studyMaterials.map((mat) => (
              <div key={mat.id} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition flex justify-between items-start">
                <div className="space-y-1">
                  <span className={`inline-block px-2 py-0.5 text-[9px] font-bold rounded-md uppercase tracking-wider ${
                    mat.category === 'Physics' ? 'bg-sky-50 text-sky-800 border border-sky-200' :
                    mat.category === 'Chemistry' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                    mat.category === 'Biology' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                    'bg-zinc-50 text-zinc-800 border border-zinc-200'
                  }`}>
                    {mat.category}
                  </span>
                  <h3 className="text-xs font-bold text-slate-800 max-w-sm">{mat.title}</h3>
                  <p className="text-[10px] text-zinc-500 leading-relaxed max-w-xs">{mat.desc}</p>
                  <div className="text-[9px] text-zinc-400 pt-1">
                    Uploaded: {mat.date} | File Size: {mat.size}
                  </div>
                </div>

                <button
                  onClick={() => {
                    alert(`Initiating download for: ${mat.title}. Thank you for using the GEM material gateway!`);
                  }}
                  className="rounded-lg p-2 hover:bg-slate-200 border border-slate-200 duration-150 flex items-center justify-center shrink-0"
                  title="Download File"
                >
                  <Download className="h-3.5 w-3.5 text-brand-blue" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
