/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Youtube, Facebook, Linkedin, ArrowUp, Send, Heart } from 'lucide-react';
import { dataService } from '../data';

export default function Footer() {
  const [newsEmail, setNewsEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [err, setErr] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailStr = newsEmail.trim();
    if (!emailStr) return;
    try {
      setErr('');
      const response = await dataService.subscribeNewsletter(emailStr);
      setSuccess(true);
      setNewsEmail('');
    } catch (error: any) {
      setErr('Error subscribing.');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="coaching-portal-footer" className="bg-[#0b0e3b] text-zinc-300 select-none pt-16 pb-8 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Branding summary */}
        <div className="col-span-1 md:col-span-4 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green font-black text-brand-blue">
              G
            </div>
            <span className="text-base font-extrabold text-white tracking-widest leading-none">
              GEM CLASSES
            </span>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            India’s premium educational sandbox for elite IIT-JEE Engineering and NEET UG Medical preparations. Guided by veteran faculties, physical amphitheaters, and 24/7 AI-grounded tutoring networks.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition duration-150">
              <Youtube className="h-4 w-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition duration-150">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition duration-150">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Course Programs Pathways */}
        <div className="col-span-1 sm:col-span-6 md:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#79D32F]">Curriculums</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><a href="#courses" className="hover:text-white transition duration-150">JEE Main Program</a></li>
            <li><a href="#courses" className="hover:text-white transition duration-150">JEE Advanced Prep</a></li>
            <li><a href="#courses" className="hover:text-white transition duration-150">NEET Ultimate (Medical)</a></li>
            <li><a href="#courses" className="hover:text-white transition duration-150">Genesis Foundation</a></li>
            <li><a href="#courses" className="hover:text-white transition duration-150">Olympiad Streams</a></li>
          </ul>
        </div>

        {/* Corporate Address & Support */}
        <div className="col-span-1 sm:col-span-6 md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#79D32F]">Contact Centers</h4>
          <ul className="space-y-3.5 text-xs">
            <li className="flex items-start">
              <MapPin className="h-4 w-4 mr-2.5 text-brand-green shrink-0 mt-0.5" />
              <span className="text-zinc-400">Harshora Chowk Bansur, Kotputli- Behror (301402) Raj.</span>
            </li>
            <li className="flex items-center">
              <Phone className="h-4 w-4 mr-2.5 text-brand-green shrink-0" />
              <span className="text-zinc-400">+91 9587886161</span>
            </li>
            <li className="flex items-center">
              <Mail className="h-4 w-4 mr-2.5 text-brand-green shrink-0" />
              <span className="text-zinc-300">info@gemclasses.com</span>
            </li>
          </ul>
        </div>

        {/* Active Newsletter Form */}
        <div className="col-span-1 md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#79D32F]">Newsletter</h4>
          <p className="text-xs text-zinc-450 leading-relaxed">
            Join 12,000+ students receiving weekly formula revision sheets, test announcements, and counseling guidance notes.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex rounded-lg overflow-hidden border border-white/10 focus-within:ring-2 focus-within:ring-brand-green/40">
              <input
                type="email"
                value={newsEmail}
                onChange={e => setNewsEmail(e.target.value)}
                placeholder="Student Email address"
                required
                className="flex-1 bg-white/5 border-none outline-none px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:ring-0"
              />
              <button
                type="submit"
                className="bg-brand-green hover:bg-[#5eb51b] px-3.5 flex items-center justify-center text-brand-blue"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            {success && <p className="text-[10px] text-brand-green font-bold">Successfully subscribed! Thank you.</p>}
            {err && <p className="text-[10px] text-rose-450 font-semibold">{err}</p>}
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
        <div>
          © {new Date().getFullYear()} GEM Premium Educational Institute Pvt. Ltd. All rights reserved.
        </div>
        <div className="flex items-center space-x-6">
          <button onClick={scrollToTop} className="flex items-center space-x-1.5 text-zinc-400 hover:text-white transition uppercase font-extrabold text-[10px]">
            <span>Scroll to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Floating Sticky Counselor WhatsApp button */}
      <a
        href="https://wa.me/919587886161"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-6 z-50 flex items-center bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2.5 rounded-full shadow-2xl transition hover:scale-105 duration-200 text-xs font-bold cursor-pointer"
        id="whatsapp-floater-button"
      >
        <span className="flex h-2 w-2 mr-2">
          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
        </span>
        Chat on WhatsApp
      </a>
    </footer>
  );
}
