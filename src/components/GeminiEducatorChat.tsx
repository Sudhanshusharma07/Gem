/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, BookOpen, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { dataService } from '../data';
import { Student } from '../types';

interface Message {
  id: string;
  sender: 'student' | 'advisor';
  text: string;
  timestamp: Date;
}

interface GeminiEducatorChatProps {
  currentStudent: Student | null;
}

export default function GeminiEducatorChat({ currentStudent }: GeminiEducatorChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'advisor',
      text: "Hello! I am your **GEM AI Academic Advisor** 🌟. I am here to help you choose the right batch (JEE, NEET, Foundation), strategize for competitive examinations, or explain our scholarship waivers. What subject or path are you planning?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    // Append user message
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'student',
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Query the API endpoint which uses the server side Gemini (with local fallback)
      const replyText = await dataService.queryChatbot(text, currentStudent);
      const advisorReply: Message = {
        id: `reply-${Date.now()}`,
        sender: 'advisor',
        text: replyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, advisorReply]);
    } catch (err) {
      console.error('Chat bot response failed:', err);
      const advisorReply: Message = {
        id: `reply-${Date.now()}`,
        sender: 'advisor',
        text: "I apologize, my neural networks are updating. Here's a quick guide: admissions are active, and our JEE & NEET offline classes start next Monday. Fill in our Admissions form, or let me know what else I can clarify!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, advisorReply]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePresetClick = (presetText: string) => {
    setInput(presetText);
  };

  return (
    <div id="gemini-chat-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Trigger floating button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="chat-toggle-btn"
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 45 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue text-white shadow-2xl hover:bg-brand-blue-hover focus:outline-none focus:ring-4 focus:ring-brand-green/40 duration-200"
          >
            <div className="relative">
              <MessageSquare className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75"></span>
                <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-green"></span>
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-panel"
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="flex h-[550px] w-96 flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-2xl mr-1"
          >
            {/* Header */}
            <div className="flex bg-brand-blue px-4 py-4 text-white items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <Sparkles className="h-5 w-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm leading-none flex items-center space-x-1">
                    <span>Academic Advisor</span>
                  </h3>
                  <p className="text-[11px] text-zinc-300 mt-1 flex items-center">
                    <span className="h-2 w-2 rounded-full bg-brand-green mr-1.5 animate-pulse"></span>
                    Powered by Gemini 2.5
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-zinc-300 hover:bg-white/10 hover:text-white transition duration-150"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start max-w-[85%] space-x-2 ${m.sender === 'student' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold leading-none ${m.sender === 'student' ? 'bg-brand-green text-brand-blue' : 'bg-brand-blue text-white'}`}>
                      {m.sender === 'student' ? <User className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                    </div>
                    <div className={`rounded-2xl px-3.5 py-2.5 text-xs shadow-sm leading-relaxed ${m.sender === 'student' ? 'bg-brand-blue text-white rounded-tr-none' : 'bg-white text-zinc-800 border border-slate-200 rounded-tl-none'}`}>
                      {/* Very simple markdown parser for bold, lists, and numbers */}
                      {m.text.split('\n').map((para, i) => {
                        const formattedText = para
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\* (.*?)/g, '• $1');
                        return (
                          <p
                            key={i}
                            className={i > 0 ? 'mt-2' : ''}
                            dangerouslySetInnerHTML={{ __html: formattedText }}
                          />
                        );
                      })}
                      <span className={`block text-[9px] mt-1.5 ${m.sender === 'student' ? 'text-zinc-300 text-right' : 'text-zinc-400'}`}>
                        {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue text-white">
                      <Sparkles className="h-3.5 w-3.5 text-brand-green" />
                    </div>
                    <div className="rounded-2xl rounded-tl-none bg-white border border-slate-200 px-4 py-3 shadow-sm">
                      <div className="flex space-x-1.5">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-blue"></span>
                        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-blue [animation-delay:0.2s]"></span>
                        <span className="h-2 w-2 animate-bounce rounded-full bg-brand-blue [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Hints */}
            <div className="bg-slate-100 border-t border-slate-200 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500 mb-1.5 px-1">Quick Questions:</p>
              <div className="flex flex-wrap gap-1">
                {[
                  'What are the course fees?',
                  'JEE Physics strategies?',
                  'How to register for G-SAT?',
                  'Olympiad registrations?'
                ].map((hint, index) => (
                  <button
                    key={index}
                    onClick={() => handlePresetClick(hint)}
                    className="rounded bg-white border border-slate-200 px-2 py-1 text-[10px] text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300 transition duration-150 text-left"
                  >
                    {hint}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Form */}
            <form onSubmit={handleSend} className="flex border-t border-slate-200 p-3 bg-white">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask your query or concept explanation..."
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none bg-zinc-50"
              />
              <button
                type="submit"
                className="ml-2 rounded-lg bg-brand-blue px-3.5 text-white hover:bg-brand-blue-hover transition duration-150 flex items-center justify-center shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
