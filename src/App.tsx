/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Search, Award, FileText, BookOpen, UserCheck, GraduationCap, ChevronRight,
  Plus, Trash2, Camera, Globe, Smartphone, ShoppingBag, MessageSquare, Clock,
  Compass, Briefcase, Layers, Activity, Info, HelpCircle, Mail, Phone, MapPin, Sparkles, ShieldAlert,
  Pencil, X, Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import StudentPortal from './components/StudentPortal';
import ResultsGallery from './components/ResultsGallery';
import HomeResultsSlider from './components/HomeResultsSlider';
import AdminDashboard from './components/AdminDashboard';
import GeminiEducatorChat from './components/GeminiEducatorChat';
import Footer from './components/Footer';

// Types and Services
import { Course, Topper, Result, NotificationItem, Blog, GalleryImage, AdmissionSubmit, EStoreItem, Student } from './types';
import { dataService } from './data';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home'); // home, courses, results, gallery, blog, estore, careers, admin, student

  // Loaded database state
  const [courses, setCourses] = useState<Course[]>([]);
  const [toppers, setToppers] = useState<Topper[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [estoreItems, setEstoreItems] = useState<EStoreItem[]>([]);

  // Selected filter criteria
  const [courseCategory, setCourseCategory] = useState<'ALL' | 'JEE' | 'NEET' | 'Foundation' | 'Online'>('ALL');
  const [galleryCategory, setGalleryCategory] = useState<'ALL' | 'Campus' | 'Activities' | 'Awards' | 'Classroom'>('ALL');

  // Interactive dialog triggers
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('course-jee-pinnacle');
  const [showStudentLoginModal, setShowStudentLoginModal] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  // Active User session tokens
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [adminUser, setAdminUser] = useState<any | null>(null);

  // Form states
  const [admissionForm, setAdmissionForm] = useState({
    studentName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    fatherName: '',
    previousAcademicScore: '',
    remarks: ''
  });

  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    courseCategory: 'JEE',
    message: ''
  });

  const [studentLoginForm, setStudentLoginForm] = useState({
    email: '',
    name: '',
    phone: ''
  });

  const [adminLoginForm, setAdminLoginForm] = useState({
    username: '',
    password: ''
  });

  // E-Store shopping cart simulation
  const [cartItems, setCartItems] = useState<{ item: EStoreItem, quantity: number }[]>([]);
  const [showCart, setShowCart] = useState(false);

  // Loading indicator flags
  const [isSubmittingAdmission, setIsSubmittingAdmission] = useState(false);
  const [isSubmittingEnquiry, setIsSubmittingEnquiry] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initial Boot-up setup to sync local storage keys & load APIs
  useEffect(() => {
    // Read local cache identities
    const studentSession = localStorage.getItem('GEM_STUDENT_SESSION');
    if (studentSession) {
      try {
        setCurrentStudent(JSON.parse(studentSession));
      } catch (e) {}
    }

    const adminSession = localStorage.getItem('GEM_ADMIN_SESSION');
    if (adminSession) {
      try {
        setAdminUser(JSON.parse(adminSession));
      } catch (e) {}
    }

    // Refresh database
    const loadCoreData = async () => {
      setLoading(true);
      try {
        const [c, t, n, b, g, e] = await Promise.all([
          dataService.getCourses(),
          dataService.getToppers(),
          dataService.getNotifications(),
          dataService.getBlogs(),
          dataService.getGallery(),
          dataService.getEStoreItems()
        ]);
        setCourses(c);
        setToppers(t);
        setNotifications(n);
        setBlogs(b);
        setGallery(g);
        setEstoreItems(e);
      } catch (err) {
        console.error('Error fetching core educational arrays:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCoreData();
  }, [currentPage]);

  // Handle Form Submissions
  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingAdmission(true);
    try {
      const payload = {
        ...admissionForm,
        targetCourse: selectedCourseId
      };
      await dataService.submitAdmission(payload);
      alert('Admission application submitted successfully! Our campus counselors will reach you shortly on WhatsApp.');
      setShowAdmissionModal(false);
      setAdmissionForm({
        studentName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        fatherName: '',
        previousAcademicScore: '',
        remarks: ''
      });
    } catch (err) {
      alert('Error submitting registration form.');
    } finally {
      setIsSubmittingAdmission(false);
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingEnquiry(true);
    try {
      await dataService.submitEnquiry(enquiryForm);
      alert('Your details and academic query have been cataloged. Our Kotputli Behror locality coordinator will call you back within 2 hours!');
      setEnquiryForm({
        name: '',
        email: '',
        phone: '',
        courseCategory: 'JEE',
        message: ''
      });
    } catch (err) {
      alert('Failed to transmit academic enquiry.');
    } finally {
      setIsSubmittingEnquiry(false);
    }
  };

  const handleStudentLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentLoginForm.email) return;
    try {
      const student = await dataService.loginStudent(
        studentLoginForm.email,
        studentLoginForm.name,
        studentLoginForm.phone
      );
      setCurrentStudent(student);
      localStorage.setItem('GEM_STUDENT_SESSION', JSON.stringify(student));
      setShowStudentLoginModal(false);
      setCurrentPage('student');
    } catch (err) {
      alert('Login transaction aborted.');
    }
  };

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const admin = await dataService.loginAdmin(
        adminLoginForm.username,
        adminLoginForm.password
      );
      setAdminUser(admin);
      localStorage.setItem('GEM_ADMIN_SESSION', JSON.stringify(admin));
      setShowAdminLoginModal(false);
      setCurrentPage('admin');
    } catch (err: any) {
      alert(err.message || 'Access Denied.');
    }
  };

  // Logouts
  const handleLogoutStudent = () => {
    setCurrentStudent(null);
    localStorage.removeItem('GEM_STUDENT_SESSION');
    setCurrentPage('home');
  };

  const handleLogoutAdmin = () => {
    setAdminUser(null);
    localStorage.removeItem('GEM_ADMIN_SESSION');
    setCurrentPage('home');
  };

  // E-Store Cart Functions
  const handleAddToCart = (item: EStoreItem) => {
    const existing = cartItems.find(c => c.item.id === item.id);
    if (existing) {
      setCartItems(cartItems.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCartItems([...cartItems, { item, quantity: 1 }]);
    }
    setShowCart(true);
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter(c => c.item.id !== itemId));
  };

  const handleCheckout = () => {
    alert("Thank you for choosing GEM books! Your order is simulated successfully. Materials will ship within 48 hours.");
    setCartItems([]);
    setShowCart(false);
  };

  // Filtering modules helpers
  const filteredCourses = courseCategory === 'ALL'
    ? courses
    : courses.filter(c => c.category === courseCategory);

  const filteredGallery = galleryCategory === 'ALL'
    ? gallery
    : gallery.filter(g => g.category === galleryCategory);

  return (
    <div id="master-coaching-institute-app" className="min-h-screen bg-slate-50 flex flex-col justify-between scroll-smooth selection:bg-brand-green/35">
      
      {/* Dynamic News Flash/Notice Board Ticker */}
      <div id="breaking-news-ticker" className="bg-[#111452] border-b border-white/5 py-2.5 px-6 overflow-hidden relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-white">
          <div className="flex items-center space-x-2.5 shrink-0 select-none">
            <span className="inline-flex h-2 w-2 rounded-full bg-brand-green animate-pulse"></span>
            <span className="bg-brand-green/10 text-[#79D32F] font-extrabold uppercase text-[9px] tracking-wider px-2 py-0.5 rounded border border-brand-green/20">
              LATEST HIGHLIGHT:
            </span>
          </div>
          
          <div className="flex-1 overflow-hidden ml-4 relative h-4">
            <div className="flex absolute space-x-12 animate-marquee whitespace-nowrap font-medium text-zinc-300">
              {notifications.map((n, i) => (
                <span key={i} className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-500 mr-2"></span>
                  <strong>[{n.type}]</strong> {n.text}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-2 shrink-0 ml-4 font-bold text-zinc-400">
            <span>Call today:</span>
            <a href="tel:+919587886161" className="text-brand-green hover:underline font-extrabold">+91 9587886161</a>
          </div>
        </div>
      </div>

      {/* Sticky Primary Header/Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        currentStudent={currentStudent}
        adminUser={adminUser}
        onLogoutStudent={handleLogoutStudent}
        onLogoutAdmin={handleLogoutAdmin}
        onTriggerStudentLogin={() => setShowStudentLoginModal(true)}
        onTriggerAdminLogin={() => setShowAdminLoginModal(true)}
        onEnrollClick={() => {
          setSelectedCourseId('course-jee-pinnacle');
          setShowAdmissionModal(true);
        }}
      />

      {/* Global content panels */}
      <main className="flex-1">
        {/* VIEW: HOME PAGE */}
        {currentPage === 'home' && (
          <div className="animate-in fade-in duration-300">
            {/* Auto Hero carousel */}
            <HeroSlider
              onRegisterClick={() => {
                setSelectedCourseId('course-jee-pinnacle');
                setShowAdmissionModal(true);
              }}
              onExploreCoursesClick={() => setCurrentPage('courses')}
              onGSatBookingClick={() => {
                setSelectedCourseId('course-online-hybrid');
                setShowAdmissionModal(true);
              }}
            />

            {/* Achievement counters Bento Grid */}
            <section id="achievement-counters-grid" className="py-12 bg-white border-b border-slate-200/60 select-none">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  {[
                    { metric: '25,000+', desc: 'Offline Students Enrolled' },
                    { metric: 'AIR 4 & 12', desc: 'Highest Ranks in 2025' },
                    { metric: '14+', desc: 'Campuses Nationwide' },
                    { metric: '90%', desc: 'Tuition Scholarships' }
                  ].map((m, index) => (
                    <div key={index} className="py-5 px-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-brand-blue/20 transition-all duration-150">
                      <h3 className="text-3xl font-black text-[#151A6A] tracking-tight font-display">{m.metric}</h3>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase mt-1.5 tracking-wider leading-none">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Prime course catalogs */}
            <section id="homepage-courses-highlight" className="py-20 bg-slate-50">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#151A6A] font-extrabold font-display">PROVEN ACADEMIC STREAMS</span>
                    <h2 className="text-2xl md:text-3xl font-black text-brand-blue tracking-tight mt-1 font-display">Our Comprehensive Coaching Programs</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['ALL', 'JEE', 'NEET', 'Foundation', 'Online'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCourseCategory(cat as any)}
                        className={`rounded-lg px-3.5 py-1.5 text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                          courseCategory === cat
                            ? 'bg-brand-blue text-white'
                            : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium'
                        }`}
                      >
                        {cat === 'ALL' ? 'All Classes' : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredCourses.slice(0, 4).map((course) => (
                    <div key={course.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-xs hover:border-brand-blue/30 transition group h-[380px]">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <span className="bg-brand-blue/5 border border-brand-blue/10 rounded px-2.5 py-0.5 text-[9px] font-black text-[#151A6A] tracking-wider uppercase font-display">
                            {course.category} Coach
                          </span>
                          <span className="text-[10px] text-zinc-400 font-semibold">{course.duration}</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-850 leading-snug group-hover:text-brand-blue duration-100 font-display">{course.name}</h3>
                        <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3">{course.description}</p>
                        
                        <div className="space-y-1.5 bg-slate-50 rounded-xl p-3 border border-slate-100">
                          {course.features.slice(0, 2).map((feat, i) => (
                            <p key={i} className="text-[10px] text-slate-600 flex items-center">
                              <span className="h-1 w-1 rounded-full bg-brand-green mr-2"></span>
                              {feat}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-4 select-none">
                        <button
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setShowAdmissionModal(true);
                          }}
                          className="flex-1 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white py-2 text-xs font-bold text-center transition cursor-pointer"
                        >
                          Apply Admission
                        </button>
                        <button
                          onClick={() => setCurrentPage('courses')}
                          className="rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-2 text-[10px] font-bold text-slate-700 duration-150 cursor-pointer text-center"
                        >
                          Curriculum
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Success Flyers & Academic Results Gallery on Home */}
            <section id="results-flyers-section" className="py-20 bg-slate-100/50 border-t border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-[10px] tracking-widest text-[#151A6A] font-extrabold uppercase font-display bg-brand-green/20 text-slate-800 border border-brand-green/30 px-3 py-1 rounded-full">
                    REVOLUTIONARY RESULTS 2025/2026
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-brand-blue tracking-tight mt-3 font-display">
                    Our Star Performers & Gallery of Success Flyers
                  </h2>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    View official result flyers and star academic scorecards of Gem Classes. Verified ranks in IIT-JEE Mains, NEET UG, and Rajasthan State Board Class XII exams.
                  </p>
                </div>

                {/* Auto-sliding Toppers Showcase */}
                <HomeResultsSlider />

                {/* CTA to Full results page */}
                <div className="mt-12 text-center select-none">
                  <button
                    onClick={() => setCurrentPage('results')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#151A6A] hover:bg-[#111452] text-[#79D32F] px-8 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-150 cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.01]"
                  >
                    Explore Full Gallery
                    <ChevronRight className="h-4 w-4 text-white" />
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Enquiry Form Column */}
            <section id="homepage-academic-enquiry" className="py-20 bg-slate-50 select-none">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="col-span-1 lg:col-span-7 space-y-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#79D32F] font-bold">COUNSELOR SUPPORT PANEL</span>
                  <h2 className="text-2xl md:text-3xl font-black text-[#151A6A] tracking-tight leading-tight">Have Questions Regarding Admissions, Scholar-waivers or hostels?</h2>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-xl mb-4">
                    Our academic deans and student support representatives analyze candidate backgrounds to custom-recommend batch speeds. Fill the enquiry desk form to queue a comprehensive callback.
                  </p>

                  <div className="space-y-4">
                    {[
                      { icon: <UserCheck className="h-5 w-5 text-brand-green" />, title: '1-to-1 Career Mapping', desc: 'Identify core strengths across physical sciences, bio & logical streams.' },
                      { icon: <Clock className="h-5 w-5 text-brand-green" />, title: 'Flexible Fee Installments', desc: 'Custom repayment frameworks with zero-impact cancellation structures.' }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200">
                        <div className="h-9 w-9 bg-brand-blue/5 border border-brand-blue/10 rounded-lg flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                          <p className="text-[10px] text-zinc-500 mt-1">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-1 lg:col-span-5">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-1.5 flex items-center">
                      <span>Representative callback Desk</span>
                      <Sparkles className="h-4.5 w-4.5 text-brand-green ml-2" />
                    </h3>
                    <p className="text-[10px] text-zinc-500 pr-4 leading-relaxed mb-6">Schedule a direct academic consulting chat session.</p>

                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">My Name</label>
                          <input
                            type="text"
                            value={enquiryForm.name}
                            onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                            required
                            placeholder="John Doe"
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50 outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Mobile</label>
                          <input
                            type="tel"
                            value={enquiryForm.phone}
                            onChange={e => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                            required
                            placeholder="e.g. +91 95878 XXXXX"
                            className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50 outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Email address</label>
                        <input
                          type="email"
                          value={enquiryForm.email}
                          onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                          required
                          placeholder="john@gmail.com"
                          className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Planned Stream</label>
                        <select
                          value={enquiryForm.courseCategory}
                          onChange={e => setEnquiryForm({ ...enquiryForm, courseCategory: e.target.value })}
                          className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50 outline-none font-semibold"
                        >
                          <option value="JEE">IIT-JEE Engineering</option>
                          <option value="NEET">NEET Medical</option>
                          <option value="Foundation">Genesis Foundation (IX / X)</option>
                          <option value="Online">Online programs</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">My queries</label>
                        <textarea
                          value={enquiryForm.message}
                          onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                          required
                          placeholder="e.g. Seeking hostel allocations details & batch timings..."
                          className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50 outline-none h-20"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingEnquiry}
                        className="w-full bg-[#151A6A] hover:bg-brand-blue-hover text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-lg transition"
                      >
                        {isSubmittingEnquiry ? 'Submitting...' : 'Request Callback'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: ENTIRE COURSES DETAIL CATALOG */}
        {currentPage === 'courses' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] bg-brand-blue/5 border border-brand-blue/15 px-3 py-1 text-xs font-bold text-brand-blue uppercase rounded-full">
                Syllabus & cohort structures
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-3">Our Core Academic Batches</h1>
              <p className="text-xs text-slate-500 leading-relaxed mt-2.5">
                Every cohort contains intensive doubt solving panels, custom printed reference sheets, and continuous mock tests. Choose your strategic course and register for admissions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {courses.map((course) => (
                <div key={course.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                  <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
                    <div>
                      <span className="bg-[#79D32F]/10 border border-brand-green/30 px-2.5 py-0.5 rounded text-[9px] font-black tracking-wider uppercase text-slate-800">
                        {course.category} stream
                      </span>
                      <h3 className="text-base font-bold text-slate-800 mt-2">{course.name}</h3>
                    </div>
                    <span className="text-xs text-brand-blue font-extrabold bg-brand-blue/5 border border-brand-blue/10 px-3 py-1.5 rounded-xl shrink-0">
                      Duration: {course.duration}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{course.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <strong className="block text-[10px] text-zinc-500 uppercase tracking-wider mb-2 font-mono">Syllabus Subjects Covered:</strong>
                      <div className="space-y-1">
                        {course.subjects.map((sub, i) => (
                          <div key={i} className="flex items-center text-slate-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-green mr-2"></span>
                            {sub}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <strong className="block text-[10px] text-zinc-500 uppercase tracking-wider mb-2 font-mono">Batch Perks & Features:</strong>
                      <div className="space-y-1">
                        {course.features.map((feat, i) => (
                          <div key={i} className="flex items-center text-slate-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mr-2"></span>
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold block leading-none">Standard Pricing:</span>
                      <strong className="text-lg text-brand-blue font-black mt-1 block">₹{(course.price || 9000).toLocaleString()} <span className="text-xs font-semibold text-zinc-500">/ Year</span></strong>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedCourseId(course.id);
                        setShowAdmissionModal(true);
                      }}
                      className="rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 px-6 text-xs font-bold uppercase transition block text-center"
                    >
                      Process Admission Form
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: RESULTS SECTION */}
        {currentPage === 'results' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] bg-brand-green/20 border border-brand-green/30 px-3.5 py-1 text-xs font-bold text-slate-800 uppercase rounded-full tracking-wider font-display">
                Honors, Merits & Success Flyers
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-3 font-display">Hall of Fame - Star Performers</h1>
              <p className="text-xs text-slate-500 leading-relaxed mt-2.5">
                Official results, board merit list certificates, and JEE/NEET rank flyers. We take pride in 100% academic transparency and top scores in the entire region.
              </p>
            </div>

            {/* Results Photo Showcase component */}
            <ResultsGallery onOpenAdmission={() => setShowAdmissionModal(true)} />
          </div>
        )}

        {/* VIEW: CAMPUS GALLERY */}
        {currentPage === 'gallery' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[10px] bg-brand-blue/5 border border-brand-blue/15 px-3 py-1 text-xs font-bold text-brand-blue uppercase rounded-full">
                Virtual Tour Campus Infrastructure
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-3">Campus Infrastructure & Life</h1>
              <p className="text-xs text-zinc-500 mt-2">
                Experience high-tech smart arenas, micro experiments practical labs, and motivating topper convocations taking place daily at GEM campuses.
              </p>
            </div>

            {/* Selector Categories block */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {['ALL', 'Campus', 'Activities', 'Awards', 'Classroom'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryCategory(cat as any)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                    galleryCategory === cat
                      ? 'bg-brand-blue text-white'
                      : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700'
                  }`}
                >
                  {cat === 'ALL' ? 'Show All Areas' : cat}
                </button>
              ))}
            </div>

            {/* Dynamic Gallery deck */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
              {filteredGallery.map((img) => (
                <div key={img.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col justify-between group">
                  <div className="relative overflow-hidden h-48 bg-zinc-100 shrink-0">
                    <img
                      referrerPolicy="no-referrer"
                      src={img.url}
                      alt={img.caption}
                      className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-[8px] font-extrabold uppercase text-white px-2.5 py-1 rounded">
                      {img.category}
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex items-center justify-center">
                    <p className="text-[11px] text-slate-600 leading-relaxed font-semibold italic text-center">
                      "{img.caption}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: NEWSROOM & REVISION BLOGS */}
        {currentPage === 'blog' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] bg-sky-50 border border-sky-100 text-sky-800 font-bold uppercase px-3 py-1 rounded-full">
                Directors revision Notes
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-3">Study Guides & newsroom</h1>
              <p className="text-xs text-slate-500 leading-relaxed mt-2">
                Get ahead with structured chemistry syntheses trees, physics dynamic formulas, and academic repeaters schedules written by Kotputli Behror locality senior faculties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col md:flex-row h-auto md:h-64">
                  <img
                    referrerPolicy="no-referrer"
                    src={blog.image}
                    alt={blog.title}
                    className="w-full md:w-56 h-40 md:h-full object-cover shrink-0"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {blog.tags.map((tag, i) => (
                          <span key={i} className="text-[8px] font-bold text-brand-blue bg-brand-blue/5 border border-brand-blue/10 px-2 py-0.5 rounded uppercase">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">{blog.title}</h3>
                      <p className="text-[10.5px] text-zinc-500 leading-relaxed line-clamp-3">{blog.excerpt}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] mt-4">
                      <span className="text-zinc-400">By: {blog.author.split(' ')[0]}</span>
                      <button
                        onClick={() => setSelectedBlog(blog)}
                        className="text-brand-blue font-extrabold flex items-center hover:underline uppercase tracking-wider"
                      >
                        Read Post <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: E-STORE */}
        {currentPage === 'estore' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300 select-none">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-200 pb-5 mb-10 gap-4">
              <div>
                <span className="text-[10px] tracking-widest text-[#79D32F] font-bold">GEM EXCLUSIVE EDITIONS</span>
                <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-1">Study materials Store</h1>
                <p className="text-xs text-zinc-500 mt-2.5 max-w-xl leading-relaxed">
                  Avoid external books clutter. Practice on high quality physical modules, NCERT checklist test-series with detailed printed solution papers.
                </p>
              </div>

              {/* Toggle cart button */}
              <button
                onClick={() => setShowCart(!showCart)}
                className="rounded-xl bg-brand-blue text-[#79D32F] hover:bg-brand-blue-hover py-3 px-5 text-xs font-extrabold flex items-center shadow-lg cursor-pointer"
              >
                <ShoppingBag className="h-4.5 w-4.5 mr-2" />
                Cart ({cartItems.reduce((acc, c) => acc + c.quantity, 0)})
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Product Deck */}
              <div className="col-span-1 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {estoreItems.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-lg transition flex flex-col justify-between h-[390px] group">
                    <div className="space-y-4">
                      <div className="relative overflow-hidden h-36 bg-zinc-100 rounded-xl shrink-0">
                        <img
                          referrerPolicy="no-referrer"
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover rounded-xl transition duration-350 group-hover:scale-103"
                        />
                        <span className="absolute bottom-2.5 left-2.5 bg-slate-900/85 text-[8px] font-extrabold uppercase text-white px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-slate-800 leading-tight line-clamp-2">{item.title}</h3>
                      <p className="text-[10px] text-slate-500 line-clamp-3 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 mt-4">
                      <strong className="text-[#151A6A] font-extrabold text-sm">₹{item.price.toLocaleString()}</strong>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="rounded-lg bg-brand-green hover:bg-[#5eb51b] font-bold text-[10px] text-brand-blue px-3 py-2 cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Simulated Sidebar Cart */}
              <div className="col-span-1 lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4">
                <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest border-b pb-3 flex justify-between items-center">
                  <span>Shopping Cart Summary</span>
                  <ShoppingBag className="h-4 w-4 text-brand-green" />
                </h3>

                {cartItems.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-8">
                    Your cart is currently empty. Add books or mock modules.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div className="divide-y divide-slate-100">
                      {cartItems.map((c) => (
                        <div key={c.item.id} className="py-2.5 flex justify-between items-center text-xs gap-4">
                          <div>
                            <strong className="block text-[#151A6A] font-semibold text-xs leading-none">{c.item.title}</strong>
                            <span className="text-[10px] text-zinc-500 block mt-1">Qty: {c.quantity} | ₹{c.item.price.toLocaleString()} each</span>
                          </div>
                          <button
                            onClick={() => handleRemoveFromCart(c.item.id)}
                            className="text-rose-600 hover:text-rose-800 shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Pre-total amount:</span>
                        <strong>₹{cartItems.reduce((acc, c) => acc + (c.item.price * c.quantity), 0).toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Courier Shipping:</span>
                        <strong className="text-emerald-600 uppercase">FREE Delivery</strong>
                      </div>
                      <div className="flex justify-between text-[#151A6A] font-black text-sm pt-2 border-t">
                        <span>Total Payable:</span>
                        <span>₹{cartItems.reduce((acc, c) => acc + (c.item.price * c.quantity), 0).toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full bg-[#151A6A] hover:bg-brand-blue-hover text-white text-xs font-bold uppercase py-3 rounded-lg transition"
                    >
                      Process Checkout Order
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CAREERS PORTAL */}
        {currentPage === 'careers' && (
          <div className="max-w-7xl mx-auto px-6 py-10 animate-in fade-in duration-300">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] bg-brand-blue/5 border border-brand-blue/15 px-3 py-1 text-xs font-bold text-brand-blue uppercase rounded-full">
                Grow with Gem Classes
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-brand-blue mt-3">Shape Young Aspirants Careers</h1>
              <p className="text-xs text-slate-550 leading-relaxed mt-2.5">
                We hire elite physics, chemistry, biology, and math deans who have proven tracks preparing AIR under-100 candidates. Excellent research setups and compensation brackets.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Positions Deck */}
              <div className="col-span-1 lg:col-span-8 space-y-5">
                {[
                  { title: 'Senior HOD - Physical & Mechanics Physics (Kotputli Behror locality Campus)', exp: '8+ Years teaching JEE Adv cohorts', price: 'Salary: Industry Best' },
                  { title: 'Associate Faculty - Botany & Plant Zoology (Kotputli Behror locality Campus)', exp: '4+ Years NEET tutoring NCERT classes', price: 'Salary: Elite plans' },
                  { title: 'Content Developer - Advanced Calculus & Trigonometry', exp: 'Experience drafting tests series metrics', price: 'Work location: Remote option' }
                ].map((job, index) => (
                  <div key={index} className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <h3 className="text-xs font-extrabold text-slate-800">{job.title}</h3>
                      <p className="text-[10px] text-zinc-500">Requirements: {job.exp}</p>
                      <span className="text-[10px] text-brand-green font-bold bg-[#79D32F]/10 border border-brand-green/20 px-2 py-0.5 rounded inline-block mt-1 uppercase">
                        {job.price}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        alert("Please drop your resume draft to hrd@gemclasses.com alongside reference letters.");
                      }}
                      className="rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-[10px] font-bold uppercase py-2.5 px-4.5 transition cursor-pointer"
                    >
                      Inquire application
                    </button>
                  </div>
                ))}
              </div>

              {/* Careers Info Card */}
              <div className="col-span-1 lg:col-span-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm select-none">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b pb-3 mb-4">
                  Why Teach at GEM?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed space-y-3.5">
                  We maintain a stress-free, analytical research ecosystem. Our educators get complete instructional aids: interactive tablets, animated physics templates, and direct evaluation feedback panels.
                </p>
                <div className="bg-slate-50 p-3.5 border rounded-xl border-slate-100 text-[10px] text-slate-500 font-medium leading-normal mt-4">
                  If you reside near Karnataka or Rajasthan main campuses, walk-in diagnostic interviews occur on the first Monday of every single month.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: ADMIN CONSOLE ROUTE */}
        {currentPage === 'admin' && adminUser && (
          <AdminDashboard onLogoutAdmin={handleLogoutAdmin} />
        )}

        {/* VIEW: STUDENT PORTAL ROUTE */}
        {currentPage === 'student' && currentStudent && (
          <div className="animate-in fade-in duration-300">
            {/* Real student portal with result filters */}
            <StudentPortal
              student={currentStudent}
              onLogout={handleLogoutStudent}
              onOpenEnrollment={() => setShowAdmissionModal(true)}
            />
          </div>
        )}
      </main>

      {/* Floating interactive chatbot advisor */}
      <GeminiEducatorChat currentStudent={currentStudent} />

      {/* Master Page Footer section */}
      <Footer />

      {/* DIALOG SIGN-IN MODAL: STUDENT PORTAL */}
      <AnimatePresence>
        {showStudentLoginModal && (
          <div id="student-auth-dialog-backdrop" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 p-6 max-w-sm w-full shadow-2xl relative select-none"
            >
              <button
                onClick={() => setShowStudentLoginModal(false)}
                className="absolute right-4 top-4 text-zinc-400 hover:text-slate-800 cursor-pointer"
              >
                ✕
              </button>
              
              <div className="text-center mb-6">
                <div className="h-10 w-10 bg-brand-green/20 border border-brand-green rounded-full flex items-center justify-center text-brand-green text-lg font-bold mx-auto mb-3">★</div>
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest">Sign In Student Gate</h3>
                <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">Access mock modules, G-SAT scheduling and view report cards.</p>
              </div>

              <form onSubmit={handleStudentLoginSubmit} className="space-y-4 text-xs select-none">
                <div>
                  <label className="block text-[9px] text-zinc-400 uppercase font-bold mb-1">Email address</label>
                  <input
                    type="email"
                    value={studentLoginForm.email}
                    onChange={e => setStudentLoginForm({ ...studentLoginForm, email: e.target.value })}
                    required
                    placeholder="e.g. Kabir@gmail.com"
                    className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-400 uppercase font-bold mb-1">Student Name (Optional if registered)</label>
                  <input
                    type="text"
                    value={studentLoginForm.name}
                    onChange={e => setStudentLoginForm({ ...studentLoginForm, name: e.target.value })}
                    placeholder="Kabir Mehta"
                    className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-[#151A6A] hover:bg-brand-blue-hover text-white py-3 font-bold rounded-lg uppercase tracking-wide transition"
                >
                  Retrieve Portal
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DIALOG SIGN-IN MODAL: ADMIN SERVICES LOCK */}
      <AnimatePresence>
        {showAdminLoginModal && (
          <div id="admin-auth-dialog-backdrop" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 p-6 max-w-sm w-full shadow-2xl relative select-none"
            >
              <button
                onClick={() => setShowAdminLoginModal(false)}
                className="absolute right-4 top-4 text-zinc-400 hover:text-slate-800 cursor-pointer"
              >
                ✕
              </button>

              <div className="text-center mb-6">
                <div className="h-10 w-10 bg-red-100 rounded-lg flex items-center justify-center text-red-650 mx-auto mb-3">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest">Admin Authorization</h3>
                <p className="text-[10px] text-zinc-450 mt-1 leading-relaxed">Authorize using academic credentials to override registry databases.</p>
              </div>

              <form onSubmit={handleAdminLoginSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[9px] text-zinc-400 uppercase font-bold mb-1">Username ID</label>
                  <input
                    type="text"
                    value={adminLoginForm.username}
                    onChange={e => setAdminLoginForm({ ...adminLoginForm, username: e.target.value })}
                    required
                    placeholder="Enter admin name (use: admin)"
                    className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-400 uppercase font-bold mb-1">Password Credentials</label>
                  <input
                    type="password"
                    value={adminLoginForm.password}
                    onChange={e => setAdminLoginForm({ ...adminLoginForm, password: e.target.value })}
                    required
                    placeholder="Enter key (use: gemadmin123)"
                    className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                  />
                </div>

                <div className="bg-slate-50 rounded p-2.5 border text-[9px] text-zinc-500 font-bold leading-normal">
                  Credentials Hint: <br />
                  👤 ID: <span className="font-mono text-zinc-800 bg-white border px-1">admin</span> <br />
                  🔑 Key: <span className="font-mono text-zinc-800 bg-white border px-1">gemadmin123</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#151A6A] hover:bg-brand-blue-hover text-white py-3 font-bold rounded-lg uppercase tracking-wide transition"
                >
                  Verify academic key
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DIALOG APPLICATION MODAL: ADMISSION ONLINE FORM */}
      <AnimatePresence>
        {showAdmissionModal && (
          <div id="admission-submission-backdrop" className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto selection:bg-brand-green/30">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl relative my-8"
            >
              <button
                onClick={() => setShowAdmissionModal(false)}
                className="absolute right-4 top-4 text-zinc-400 hover:text-slate-800 cursor-pointer"
              >
                ✕
              </button>

              <div className="border-b border-slate-100 pb-3 mb-6">
                <span className="text-[10px] text-brand-green bg-brand-blue text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 rounded">
                  Admission registration
                </span>
                <h3 className="text-base font-extrabold text-[#151A6A] mt-2 flex items-center">
                  <span>Register Student Profile Online</span>
                  <Sparkles className="h-4.5 w-4.5 text-brand-green ml-2" />
                </h3>
                <p className="text-[10px] text-zinc-450 mt-1 leading-normal">Selected Target Course Batch Key: <span className="font-mono font-bold bg-slate-100 text-brand-blue border px-2 py-0.2 rounded inline-block">{selectedCourseId}</span></p>
              </div>

              <form onSubmit={handleAdmissionSubmit} className="space-y-4 text-xs select-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Student Name</label>
                    <input
                      type="text"
                      value={admissionForm.studentName}
                      onChange={e => setAdmissionForm({ ...admissionForm, studentName: e.target.value })}
                      required
                      placeholder="e.g. Kabir Mehra"
                      className="w-full border border-slate-200 p-2.5 rounded-lg Outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Father's Full Name</label>
                    <input
                      type="text"
                      value={admissionForm.fatherName}
                      onChange={e => setAdmissionForm({ ...admissionForm, fatherName: e.target.value })}
                      required
                      placeholder="e.g. Ramesh Mehra"
                      className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Mobile number</label>
                    <input
                      type="tel"
                      value={admissionForm.phone}
                      onChange={e => setAdmissionForm({ ...admissionForm, phone: e.target.value })}
                      required
                      placeholder="e.g. +91 95878 XXXXX"
                      className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      value={admissionForm.email}
                      onChange={e => setAdmissionForm({ ...admissionForm, email: e.target.value })}
                      required
                      placeholder="e.g. kabir@gmail.com"
                      className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={admissionForm.dateOfBirth}
                      onChange={e => setAdmissionForm({ ...admissionForm, dateOfBirth: e.target.value })}
                      required
                      className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Previous Academic Board Score</label>
                    <input
                      type="text"
                      value={admissionForm.previousAcademicScore}
                      onChange={e => setAdmissionForm({ ...admissionForm, previousAcademicScore: e.target.value })}
                      required
                      placeholder="e.g. 96% in Class X Boards"
                      className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] text-zinc-400 font-bold uppercase mb-1">Notes / Remarks / Hostel Intentions</label>
                  <textarea
                    value={admissionForm.remarks}
                    onChange={e => setAdmissionForm({ ...admissionForm, remarks: e.target.value })}
                    placeholder="e.g. Requesting physical hostel services detail or discount considerations based on boards marks..."
                    className="w-full border border-slate-200 p-2.5 rounded-lg outline-none bg-slate-50 focus:ring-1 focus:ring-brand-blue h-16"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingAdmission}
                  className="w-full bg-[#151A6A] hover:bg-brand-blue-hover text-white py-3.5 font-bold uppercase tracking-wide rounded-lg transition"
                >
                  {isSubmittingAdmission ? 'Transmitting details...' : 'Submit Application Form'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DIALOG DETAILS MODAL: BLOG VIEWER */}
      <AnimatePresence>
        {selectedBlog && (
          <div id="blog-content-modal-backdrop" className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto selection:bg-brand-green/30">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl border border-slate-200 p-6 max-w-2xl w-full shadow-2xl relative my-8 text-slate-800"
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute right-4 top-4 text-zinc-400 hover:text-slate-800 cursor-pointer text-sm font-bold bg-slate-100 p-1.5 rounded-full"
              >
                ✕
              </button>

              <div className="border-b border-slate-100 pb-3 mb-6">
                <span className="bg-brand-blue/5 border border-brand-blue/15 px-3 py-1 text-[9px] font-black uppercase text-brand-blue rounded">
                  Academic publication
                </span>
                <h1 className="text-base md:text-lg font-black text-brand-blue mt-2.5 leading-snug">{selectedBlog.title}</h1>
                <p className="text-[10px] text-zinc-450 mt-1">Written by: <strong>{selectedBlog.author}</strong> on {selectedBlog.date}</p>
              </div>

              {/* Blog body mock parser */}
              <div className="text-xs space-y-4 leading-relaxed max-h-96 overflow-y-auto pr-2">
                <img
                  referrerPolicy="no-referrer"
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="w-full h-44 object-cover rounded-xl shrink-0"
                />
                
                {selectedBlog.content.split('\n').map((para, idx) => {
                  if (para.startsWith('###')) {
                    return <h3 key={idx} className="text-xs font-extrabold text-brand-blue uppercase tracking-wide pt-2">{para.replace('###', '')}</h3>;
                  }
                  if (para.startsWith('-')) {
                    return <li key={idx} className="ml-4 list-disc pl-1">{para.substring(1).trim()}</li>;
                  }
                  return <p key={idx} className="text-zinc-700">{para}</p>;
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end mt-6">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-5 py-2 rounded-lg text-xs cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
