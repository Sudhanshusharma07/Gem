/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ChevronDown, User, ShieldAlert, GraduationCap, Phone, Sparkles } from 'lucide-react';
import { Student } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  currentStudent: Student | null;
  adminUser: any | null;
  onLogoutStudent: () => void;
  onLogoutAdmin: () => void;
  onTriggerStudentLogin: () => void;
  onTriggerAdminLogin: () => void;
  onEnrollClick: () => void;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  currentStudent,
  adminUser,
  onLogoutStudent,
  onLogoutAdmin,
  onTriggerStudentLogin,
  onTriggerAdminLogin,
  onEnrollClick
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const [moreDropdown, setMoreDropdown] = useState(false);

  const mainNavLinks = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'results', label: 'Results & Toppers' },
    { id: 'estore', label: 'E-Store' }
  ];

  const moreNavLinks = [
    { id: 'gallery', label: 'Campus Gallery' },
    { id: 'blog', label: 'Newsroom & Blogs' },
    { id: 'careers', label: 'Careers' }
  ];

  const allNavLinks = [...mainNavLinks, ...moreNavLinks];

  const handleLinkClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    setCoursesDropdown(false);
    setMoreDropdown(false);
  };

  return (
    <nav id="master-sticky-navbar" className="sticky top-0 z-40 w-full bg-brand-blue border-b border-white/10 select-none shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo and Title */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleLinkClick('home')}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green shadow-sm">
            <span className="text-xl font-black text-brand-blue font-display">G</span>
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white flex items-center leading-none font-display">
              GEM CLASSES
            </span>
            <span className="text-[9px] tracking-widest text-[#79D32F] block mt-1 uppercase font-semibold">
              Shaping Future Leaders
            </span>
          </div>
        </div>

        {/* Desktop Navbar links */}
        <div className="hidden lg:flex items-center space-x-1.5">
          {mainNavLinks.map((link) => (
            <button
              id={`nav-link-${link.id}`}
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                currentPage === link.id
                  ? 'text-brand-green bg-white/10'
                  : 'text-zinc-200 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          {/* Courses Category Quick Dropdown */}
          <div className="relative">
            <button
              id="courses-quick-dropdown-trigger"
              onClick={() => {
                setCoursesDropdown(!coursesDropdown);
                setMoreDropdown(false);
              }}
              className="flex items-center rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase text-zinc-200 hover:text-white hover:bg-white/5 transition duration-150 cursor-pointer"
            >
              Programs <ChevronDown className="ml-1 h-3.5 w-3.5" />
            </button>

            {coursesDropdown && (
              <div id="courses-dropdown-list" className="absolute top-11 right-0 w-60 rounded-xl bg-white border border-slate-200 py-2 shadow-2xl text-slate-805 animate-in fade-in slide-in-from-top-3 duration-150 z-50">
                <button
                  onClick={() => { handleLinkClick('courses'); setCoursesDropdown(false); }}
                  className="flex w-full px-4 py-2 text-xs text-left hover:bg-slate-50 font-bold"
                >
                  IIT-JEE Engineering (Class XI, XII & Repeaters)
                </button>
                <button
                  onClick={() => { handleLinkClick('courses'); setCoursesDropdown(false); }}
                  className="flex w-full px-4 py-2 text-xs text-left hover:bg-slate-50 font-bold"
                >
                  NEET UG Medical (All-NCERT Syllabus)
                </button>
                <button
                  onClick={() => { handleLinkClick('courses'); setCoursesDropdown(false); }}
                  className="flex w-full px-4 py-2 text-xs text-left hover:bg-slate-50 font-bold"
                >
                  Genesis Foundation (Class VIII to X Boards)
                </button>
                <button
                  onClick={() => { handleLinkClick('courses'); setCoursesDropdown(false); }}
                  className="flex w-full px-4 py-2 text-xs text-left hover:bg-slate-50 font-bold"
                >
                  Online Live Stream Tutorials
                </button>
              </div>
            )}
          </div>

          {/* More option dropdown */}
          <div className="relative">
            <button
              id="more-quick-dropdown-trigger"
              onClick={() => {
                setMoreDropdown(!moreDropdown);
                setCoursesDropdown(false);
              }}
              className={`flex items-center rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase transition duration-150 cursor-pointer ${
                moreNavLinks.some(link => currentPage === link.id)
                  ? 'text-brand-green bg-white/10'
                  : 'text-zinc-200 hover:text-white hover:bg-white/5'
              }`}
            >
              More <ChevronDown className="ml-1 h-3.5 w-3.5" />
            </button>

            {moreDropdown && (
              <div id="more-dropdown-list" className="absolute top-11 right-0 w-48 rounded-xl bg-white border border-slate-200 py-2 shadow-2xl text-slate-805 animate-in fade-in slide-in-from-top-3 duration-150 z-50">
                {moreNavLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => { handleLinkClick(link.id); setMoreDropdown(false); }}
                    className={`flex w-full px-4.5 py-2.5 text-xs text-left hover:bg-slate-50 font-bold transition duration-100 ${
                      currentPage === link.id ? 'text-brand-green bg-slate-50 font-extrabold' : 'text-slate-700'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls Side (Student Portal / Admin / Call / WhatsApp button) */}
        <div className="hidden lg:flex items-center space-x-3">
          <a
            href="tel:+919587886161"
            className="flex items-center text-xs font-bold text-zinc-300 hover:text-white mr-2 transition duration-150"
          >
            <Phone className="h-4 w-4 mr-1.5 text-brand-green" />
            +91 9587886161
          </a>

          {/* Admin User Status */}
          {adminUser ? (
            <div className="flex items-center space-x-2 bg-rose-950/40 border border-rose-500/30 px-3 py-1.5 rounded-lg text-rose-300">
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <button
                onClick={() => setCurrentPage('admin')}
                className="text-xs font-bold hover:underline"
              >
                Console
              </button>
              <span className="text-zinc-600">|</span>
              <button
                onClick={onLogoutAdmin}
                className="text-[10px] text-zinc-400 hover:text-white uppercase font-bold"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              id="navbar-admin-login-btn"
              onClick={onTriggerAdminLogin}
              className="text-zinc-400 hover:text-white text-xs font-bold bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 transition"
            >
              Admin Lock
            </button>
          )}

          {/* Student Login Status */}
          {currentStudent ? (
            <div className="flex items-center space-x-2 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-emerald-400">
              <User className="h-4 w-4 text-brand-green" />
              <button
                onClick={() => setCurrentPage('student')}
                className="text-xs font-bold hover:underline"
              >
                {currentStudent.name.split(' ')[0]}'s Portal
              </button>
              <span className="text-zinc-600">|</span>
              <button
                onClick={onLogoutStudent}
                className="text-[10px] text-zinc-400 hover:text-white uppercase font-bold"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              id="navbar-student-portal-btn"
              onClick={onTriggerStudentLogin}
              className="rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold px-3 py-2 transition flex items-center cursor-pointer"
            >
              <User className="h-3.5 w-3.5 mr-1.5 text-brand-green" />
              Student Portal
            </button>
          )}

          {/* Prompt/Enroll CTA */}
          <button
            id="navbar-enroll-cta"
            onClick={onEnrollClick}
            className="rounded-lg bg-[#79D32F] hover:bg-[#5eb51b] font-bold text-xs uppercase text-[#151A6A] px-4.5 py-2 transition shadow-md shadow-brand-green/20 duration-150 cursor-pointer"
          >
            Apply Admission
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center space-x-2">
          {currentStudent && (
            <button
              onClick={() => setCurrentPage('student')}
              className="h-8 w-8 flex items-center justify-center rounded-full bg-emerald-950 border border-brand-green/30 text-brand-green"
            >
              <User className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-zinc-300 hover:text-white hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="navigation-mobile-drawer" className="lg:hidden border-t border-white/10 bg-brand-blue px-6 py-4 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {allNavLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`flex w-full rounded-lg px-3 py-2.5 text-sm font-semibold tracking-wide ${
                  currentPage === link.id
                    ? 'text-brand-green bg-white/10'
                    : 'text-zinc-200 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-3">
            {/* Admissions */}
            <button
              onClick={() => { handleLinkClick('home'); onEnrollClick(); }}
              className="flex w-full items-center justify-center rounded-lg bg-brand-green text-brand-blue font-bold text-xs uppercase py-3"
            >
              Apply Online Admission
            </button>

            {/* Student Logins */}
            {currentStudent ? (
              <button
                onClick={() => handleLinkClick('student')}
                className="flex w-full items-center justify-center rounded-lg bg-zinc-800 text-white font-bold text-xs py-3"
              >
                Go to Student Portal ({currentStudent.name})
              </button>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onTriggerStudentLogin(); }}
                className="flex w-full items-center justify-center rounded-lg bg-zinc-800 text-white font-bold text-xs py-3"
              >
                Sign In Student Portal
              </button>
            )}

            {/* Admin Access inside Mobiles */}
            {adminUser ? (
              <button
                onClick={() => handleLinkClick('admin')}
                className="flex w-full items-center justify-center rounded-lg bg-rose-950 text-rose-300 font-bold text-xs py-3"
              >
                Admin Control Panel
              </button>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); onTriggerAdminLogin(); }}
                className="flex w-full items-center justify-center p-2 text-zinc-400 hover:text-white text-xs font-semibold"
              >
                Academic Admin Authentication
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
