/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  FileText, Award, Calendar, BookOpen, Clock, UserCheck, HelpCircle,
  Plus, Trash2, Edit, Check, X, ShieldAlert, Image, Mail, ExternalLink, RefreshCw
} from 'lucide-react';
import { dataService } from '../data';
import {
  Course, Topper, Result, NotificationItem, Blog, GalleryImage, AdmissionSubmit, Enquiry
} from '../types';

interface AdminDashboardProps {
  onLogoutAdmin: () => void;
}

type AdminTab = 'courses' | 'results' | 'notifications' | 'toppers' | 'gallery' | 'blogs' | 'admissions' | 'enquiries' | 'newsletters';

export default function AdminDashboard({ onLogoutAdmin }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('courses');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Entities state
  const [courses, setCourses] = useState<Course[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [toppers, setToppers] = useState<Topper[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionSubmit[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [subscribers, setSubscribers] = useState<{ email: string, subscribedAt: string }[]>([]);

  // Editing state toggles & inputs
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [newCourse, setNewCourse] = useState<Partial<Course>>({ name: '', category: 'JEE', duration: '', description: '', price: 9000, subjects: [], features: [] });
  const [newResult, setNewResult] = useState<Partial<Result>>({ rollNumber: '', name: '', exam: 'JEE Main', rank: '', score: '', status: 'Qualified' });
  const [newNotification, setNewNotification] = useState<Partial<NotificationItem>>({ text: '', type: 'General', important: false });
  const [newTopper, setNewTopper] = useState<Partial<Topper>>({ name: '', score: '', exam: '', year: '2026', testimonial: '', image: '' });
  const [newGallery, setNewGallery] = useState<Partial<GalleryImage>>({ url: '', caption: '', category: 'Campus' });
  const [newBlog, setNewBlog] = useState<Partial<Blog>>({ title: '', excerpt: '', content: '', author: '', tags: [], image: '' });

  // Subjects & Features input buffers
  const [subjectsStr, setSubjectsStr] = useState('');
  const [featuresStr, setFeaturesStr] = useState('');
  const [tagsStr, setTagsStr] = useState('');

  // Loaded database elements
  const fetchData = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const [cRes, rRes, nRes, tRes, gRes, bRes, aRes, eRes, sRes] = await Promise.all([
        dataService.getCourses(),
        dataService.getResults(),
        dataService.getNotifications(),
        dataService.getToppers(),
        dataService.getGallery(),
        dataService.getBlogs(),
        dataService.getAdmissions(),
        dataService.getEnquiries(),
        dataService.getSubscribers()
      ]);
      setCourses(cRes);
      setResults(rRes);
      setNotifications(nRes);
      setToppers(tRes);
      setGallery(gRes);
      setBlogs(bRes);
      setAdmissions(aRes);
      setEnquiries(eRes);
      setSubscribers(sRes);
    } catch (err: any) {
      setErrorMessage('Failed to load records from the full-stack portal. Re-querying server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  // CRUD for Courses
  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.name || !newCourse.duration) return;
    try {
      const payload = {
        ...newCourse,
        subjects: subjectsStr.split(',').map(s => s.trim()).filter(Boolean),
        features: featuresStr.split(',').map(f => f.trim()).filter(Boolean)
      } as Omit<Course, 'id'>;
      await dataService.addCourse(payload);
      triggerSuccess('Course batch added successfully!');
      setNewCourse({ name: '', category: 'JEE', duration: '', description: '', price: 9000, subjects: [], features: [] });
      setSubjectsStr('');
      setFeaturesStr('');
      fetchData();
    } catch (err) {
      setErrorMessage('Error adding course.');
    }
  };

  const handleDeleteCourse = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this course batch?')) return;
    try {
      await dataService.deleteCourse(id);
      triggerSuccess('Course deleted successfully.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting item.');
    }
  };

  // CRUD for Results
  const handleCreateResult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResult.rollNumber || !newResult.name || !newResult.rank) return;
    try {
      await dataService.addResult(newResult as Result);
      triggerSuccess('Result scorecard added successfully.');
      setNewResult({ rollNumber: '', name: '', exam: 'JEE Main', rank: '', score: '', status: 'Qualified' });
      fetchData();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error saving result. Roll numbers must be unique.');
    }
  };

  const handleDeleteResult = async (roll: string) => {
    if (!window.confirm('Are you sure you want to delete this result entry?')) return;
    try {
      await dataService.deleteResult(roll);
      triggerSuccess('Result scorecard deleted.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting report.');
    }
  };

  // CRUD for Notifications
  const handleCreateNotif = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotification.text) return;
    try {
      await dataService.addNotification(
        newNotification.text,
        newNotification.type || 'General',
        newNotification.important || false
      );
      triggerSuccess('Flash Notification posted successfully.');
      setNewNotification({ text: '', type: 'General', important: false });
      fetchData();
    } catch (err) {
      setErrorMessage('Error saving news announcement.');
    }
  };

  const handleDeleteNotif = async (id: string) => {
    try {
      await dataService.deleteNotification(id);
      triggerSuccess('Notice removed.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting notice.');
    }
  };

  // CRUD for Toppers
  const handleCreateTopper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopper.name || !newTopper.score) return;
    const defaultImg = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80';
    try {
      await dataService.addTopper({
        name: newTopper.name,
        score: newTopper.score,
        exam: newTopper.exam || 'JEE Main',
        year: newTopper.year || '2026',
        testimonial: newTopper.testimonial || 'Fantastic faculty panels!',
        image: newTopper.image || defaultImg
      });
      triggerSuccess('Topper entry saved successfully!');
      setNewTopper({ name: '', score: '', exam: '', year: '2026', testimonial: '', image: '' });
      fetchData();
    } catch (err) {
      setErrorMessage('Error adding topper records.');
    }
  };

  const handleDeleteTopper = async (id: string) => {
    if (!window.confirm('Delete this topper?')) return;
    try {
      await dataService.deleteTopper(id);
      triggerSuccess('Topper deleted.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting topper.');
    }
  };

  // CRUD for Gallery
  const handleCreateGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGallery.url || !newGallery.caption) return;
    try {
      await dataService.addGalleryItem({
        url: newGallery.url,
        caption: newGallery.caption,
        category: newGallery.category as any || 'Campus'
      });
      triggerSuccess('Gallery piece uploaded.');
      setNewGallery({ url: '', caption: '', category: 'Campus' });
      fetchData();
    } catch (err) {
      setErrorMessage('Error adding to gallery.');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    try {
      await dataService.deleteGalleryItem(id);
      triggerSuccess('Gallery item deleted.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting record.');
    }
  };

  // CRUD for Blogs
  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content) return;
    const bImg = 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop&q=80';
    try {
      await dataService.addBlog({
        title: newBlog.title,
        excerpt: newBlog.excerpt || '',
        content: newBlog.content,
        author: newBlog.author || 'GEM Counselor Panel',
        tags: tagsStr.split(',').map(t => t.trim()).filter(Boolean),
        image: newBlog.image || bImg
      });
      triggerSuccess('Blog article published to newsroom!');
      setNewBlog({ title: '', excerpt: '', content: '', author: '', tags: [], image: '' });
      setTagsStr('');
      fetchData();
    } catch (err) {
      setErrorMessage('Error publishing blog article.');
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await dataService.deleteBlog(id);
      triggerSuccess('Blog deleted.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error deleting blog.');
    }
  };

  // Admissions actions (Status changes)
  const handleSetAdmissionStatus = async (id: string, stat: 'approved' | 'rejected') => {
    try {
      await dataService.updateAdmissionStatus(id, stat);
      triggerSuccess(`Admission proposal set to ${stat}.`);
      fetchData();
    } catch (err) {
      setErrorMessage('Error upgrading status record.');
    }
  };

  // Advisory enquiries toggler
  const handleSetEnquiryStatus = async (id: string) => {
    try {
      await dataService.updateEnquiryStatus(id, 'addressed');
      triggerSuccess('Enquiry flagged as addressed.');
      fetchData();
    } catch (err) {
      setErrorMessage('Error changing status.');
    }
  };

  const tabs: { id: AdminTab, label: string }[] = [
    { id: 'courses', label: 'Manage Courses' },
    { id: 'results', label: 'Manage Results' },
    { id: 'notifications', label: 'Flash News' },
    { id: 'toppers', label: 'Rankers Hall' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'blogs', label: 'Blogs/Newsroom' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'enquiries', label: 'Enquiries' },
    { id: 'newsletters', label: 'Newsletter' }
  ];

  return (
    <div id="admin-management-dashboard" className="max-w-7xl mx-auto px-6 py-10 select-none">
      {/* Console Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#151A6A] p-6 rounded-2xl mb-8 border border-white/10 shadow-xl text-white">
        <div className="flex items-center space-x-3.5 mb-4 md:mb-0">
          <div className="h-11 w-11 rounded-lg bg-red-650 flex items-center justify-center border border-red-400/40">
            <ShieldAlert className="h-6 w-6 text-red-400" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight uppercase flex items-center">
              GEM Academic Console
            </h1>
            <p className="text-[10px] text-zinc-300 mt-0.5 uppercase tracking-widest">
              Dean & Master Registry Control center
            </p>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={fetchData}
            title="Refresh database records"
            className="rounded-xl border border-white/10 hover:bg-white/10 p-3 flex items-center justify-center transition cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={onLogoutAdmin}
            className="rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2.5 transition cursor-pointer"
          >
            Logout admin Panel
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-400 text-emerald-800 rounded-xl text-xs font-semibold flex items-center">
          <Check className="h-4.5 w-4.5 mr-2" />
          {successMsg}
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-400 text-rose-800 rounded-xl text-xs">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation panel */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-4 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-r border-slate-200 lg:pr-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex rounded-lg px-4 py-3 text-xs font-bold leading-none uppercase shrink-0 transition text-left cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-blue text-[#79D32F] font-black'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[500px]">
          {loading && courses.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-xs text-slate-500 font-bold">
              Connecting database server...
            </div>
          ) : (
            <>
              {/* Tab: Courses CRUD */}
              {activeTab === 'courses' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-zinc-100 pb-3">
                    Course Batches Catalog (Total: {courses.length})
                  </h2>

                  {/* Add form */}
                  <form onSubmit={handleCreateCourse} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <p className="text-[11px] uppercase tracking-wider font-extrabold text-brand-blue">Add New Classroom / Hybrid Course</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Course Name</label>
                        <input
                          type="text"
                          value={newCourse.name}
                          onChange={e => setNewCourse({ ...newCourse, name: e.target.value })}
                          placeholder="e.g. JEE Olympiad Achievers Stream"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Category</label>
                        <select
                          value={newCourse.category}
                          onChange={e => setNewCourse({ ...newCourse, category: e.target.value as any })}
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        >
                          <option value="JEE">JEE Engineering</option>
                          <option value="NEET">NEET Medical</option>
                          <option value="Foundation">Genesis Foundation</option>
                          <option value="Online">Online programs</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Duration & Batches</label>
                        <input
                          type="text"
                          value={newCourse.duration}
                          onChange={e => setNewCourse({ ...newCourse, duration: e.target.value })}
                          placeholder="e.g. 1 Year (Class XII + Droppers)"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Tuition Fees (INR)</label>
                        <input
                          type="number"
                          value={newCourse.price}
                          onChange={e => setNewCourse({ ...newCourse, price: Number(e.target.value) })}
                          placeholder="e.g. 110000"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Subjects (Comma separated)</label>
                        <input
                          type="text"
                          value={subjectsStr}
                          onChange={e => setSubjectsStr(e.target.value)}
                          placeholder="Physics, Chemistry, Maths"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Aptitude Perks/Features</label>
                        <input
                          type="text"
                          value={featuresStr}
                          onChange={e => setFeaturesStr(e.target.value)}
                          placeholder="e.g. 24/7 doubts, NCERT notes"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Interactive Description</label>
                      <textarea
                        value={newCourse.description}
                        onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                        placeholder="Detailed targets & course outlines..."
                        className="w-full border border-slate-200 p-2 rounded text-xs bg-white h-20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Save Course Scheme
                    </button>
                  </form>

                  {/* Listings */}
                  <div className="space-y-4">
                    {courses.map((c) => (
                      <div key={c.id} className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="bg-brand-blue text-brand-green px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase uppercase">
                              {c.category}
                            </span>
                            <h3 className="text-xs font-bold text-slate-800">{c.name}</h3>
                          </div>
                          <p className="text-[11px] text-zinc-500 max-w-xl">{c.description}</p>
                          <div className="text-[10px] text-slate-600">
                            <strong>Duration:</strong> {c.duration} | <strong>Fee:</strong> ₹{(c.price || 0).toLocaleString()}
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteCourse(c.id)}
                          className="text-rose-600 hover:text-white border border-rose-200 hover:bg-rose-600 rounded p-2 transition flex items-center justify-center self-end md:self-auto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab: Results CRUD */}
              {activeTab === 'results' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-light-100 pb-3">
                    Exam Performance Registry (Search Scorecards)
                  </h2>

                  <form onSubmit={handleCreateResult} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <p className="text-[11px] uppercase tracking-wider font-extrabold text-brand-blue">Add Student Result Scorecard</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Roll Number</label>
                        <input
                          type="text"
                          value={newResult.rollNumber}
                          onChange={e => setNewResult({ ...newResult, rollNumber: e.target.value })}
                          placeholder="e.g. GEM202610"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Student Name</label>
                        <input
                          type="text"
                          value={newResult.name}
                          onChange={e => setNewResult({ ...newResult, name: e.target.value })}
                          placeholder="e.g. Shreya Ghoshal"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Exam Type</label>
                        <select
                          value={newResult.exam}
                          onChange={e => setNewResult({ ...newResult, exam: e.target.value })}
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-semibold"
                        >
                          <option value="JEE Main">JEE Main</option>
                          <option value="JEE Advanced">JEE Advanced</option>
                          <option value="NEET UG">NEET UG</option>
                          <option value="Foundation Board">Genesis Boards</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">AIR Rank or %ile</label>
                        <input
                          type="text"
                          value={newResult.rank}
                          onChange={e => setNewResult({ ...newResult, rank: e.target.value })}
                          placeholder="e.g. AIR 12 or 99.85 %ile"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Academic Score</label>
                        <input
                          type="text"
                          value={newResult.score}
                          onChange={e => setNewResult({ ...newResult, score: e.target.value })}
                          placeholder="e.g. 710/720 or 290/360"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Qualifying status</label>
                        <input
                          type="text"
                          value={newResult.status}
                          onChange={e => setNewResult({ ...newResult, status: e.target.value })}
                          placeholder="e.g. Qualified"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-bold"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Publish Performance Record
                    </button>
                  </form>

                  {/* Table Listings */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left text-slate-800">
                      <thead className="bg-slate-100 uppercase text-[9px] font-extrabold text-zinc-500 tracking-wider">
                        <tr>
                          <th className="px-4 py-3">Roll number</th>
                          <th className="px-4 py-3">Student Name</th>
                          <th className="px-4 py-3">Exam Stream</th>
                          <th className="px-4 py-3">Rank/Percentile</th>
                          <th className="px-4 py-3">Score</th>
                          <th className="px-4 py-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {results.map((r) => (
                          <tr key={r.rollNumber} className="hover:bg-slate-50">
                            <td className="px-4 py-2 font-mono font-bold text-brand-blue">{r.rollNumber}</td>
                            <td className="px-4 py-2 font-semibold">{r.name}</td>
                            <td className="px-4 py-2">{r.exam}</td>
                            <td className="px-4 py-2 font-extrabold text-[#79D32F]">{r.rank}</td>
                            <td className="px-4 py-2 font-semibold">{r.score}</td>
                            <td className="px-4 py-2">
                              <button
                                onClick={() => handleDeleteResult(r.rollNumber)}
                                className="text-rose-600 hover:text-rose-800"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab: Notifications / news CRUD */}
              {activeTab === 'notifications' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-zinc-100 pb-3">
                    Push news Flashes (Total: {notifications.length})
                  </h2>

                  <form onSubmit={handleCreateNotif} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1 font-mono">Notification Body Context</label>
                      <textarea
                        value={newNotification.text}
                        onChange={e => setNewNotification({ ...newNotification, text: e.target.value })}
                        placeholder="Write dynamic student flash notifications..."
                        className="w-full border border-slate-200 p-2 text-xs bg-white rounded h-16"
                        required
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Broadcasting Category</label>
                        <select
                          value={newNotification.type}
                          onChange={e => setNewNotification({ ...newNotification, type: e.target.value as any })}
                          className="border border-slate-200 p-2 rounded text-xs bg-white font-bold"
                        >
                          <option value="General">General Broadcast</option>
                          <option value="Batch">Batch Updates</option>
                          <option value="Exam">Exam Details</option>
                          <option value="Result">Admissions Achievements</option>
                        </select>
                      </div>
                      <label className="flex items-center space-x-2 text-xs text-slate-700 font-bold">
                        <input
                          type="checkbox"
                          checked={newNotification.important || false}
                          onChange={e => setNewNotification({ ...newNotification, important: e.target.checked })}
                          className="h-4 w-4 rounded border-slate-300 focus:ring-brand-blue"
                        />
                        <span>Flag as Red Highlighted Alert</span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Broadcast Announcement
                    </button>
                  </form>

                  <div className="space-y-3">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 flex justify-between items-center bg-white shadow-xs">
                        <div className="flex items-center space-x-3">
                          <span className={`${n.important ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-800'} text-[9px] font-bold px-2 py-0.5 rounded-full`}>
                            {n.type}
                          </span>
                          <div>
                            <p className="text-xs text-slate-800 font-semibold">{n.text}</p>
                            <span className="text-[9px] text-zinc-400">Published date: {n.date}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteNotif(n.id)}
                          className="text-rose-600 hover:text-rose-950 p-1 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab: Toppers Hall of Fame CRUD */}
              {activeTab === 'toppers' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-light-100 pb-3">
                    Outstanding Toppers Hall of Fame
                  </h2>

                  <form onSubmit={handleCreateTopper} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <p className="text-[11px] uppercase tracking-wider font-extrabold text-brand-blue">Roll Out a Star Performer</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Topper Name</label>
                        <input
                          type="text"
                          value={newTopper.name}
                          onChange={e => setNewTopper({ ...newTopper, name: e.target.value })}
                          placeholder="e.g. Ravi Teja"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Award/Rank Score</label>
                        <input
                          type="text"
                          value={newTopper.score}
                          onChange={e => setNewTopper({ ...newTopper, score: e.target.value })}
                          placeholder="e.g. AIR 1 (JEE Adv)"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text text-[10px] text-zinc-500 uppercase font-bold mb-1">Stream Details</label>
                        <input
                          type="text"
                          value={newTopper.exam}
                          onChange={e => setNewTopper({ ...newTopper, exam: e.target.value })}
                          placeholder="e.g. JEE Advanced 2026"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Topper Portrait Image URL</label>
                        <input
                          type="text"
                          value={newTopper.image}
                          onChange={e => setNewTopper({ ...newTopper, image: e.target.value })}
                          placeholder="e.g. https://images.unsplash.com/..."
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Felicitation Year</label>
                        <input
                          type="text"
                          value={newTopper.year}
                          onChange={e => setNewTopper({ ...newTopper, year: e.target.value })}
                          placeholder="2026"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Topper Testimonial & Success Secret</label>
                      <textarea
                        value={newTopper.testimonial}
                        onChange={e => setNewTopper({ ...newTopper, testimonial: e.target.value })}
                        placeholder="Share advice with juniors..."
                        className="w-full border border-slate-200 p-2 text-xs bg-white rounded h-20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Publish Star Topper profile
                    </button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {toppers.map((t) => (
                      <div key={t.id} className="border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition bg-slate-50 relative flex flex-col justify-between h-[340px]">
                        <img
                          referrerPolicy="no-referrer"
                          src={t.image}
                          alt={t.name}
                          className="w-full h-32 object-cover object-top"
                        />
                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="text-xs font-bold text-slate-800">{t.name}</h3>
                              <span className="bg-brand-green text-brand-blue text-[9px] font-extrabold px-2 py-0.5 rounded uppercase">
                                {t.score}
                              </span>
                            </div>
                            <p className="text-[10px] text-zinc-500 mt-0.5">{t.exam} ({t.year})</p>
                            <p className="text-[10px] text-zinc-600 line-clamp-4 mt-2.5 italic">"{t.testimonial}"</p>
                          </div>
                          <button
                            onClick={() => handleDeleteTopper(t.id)}
                            className="text-rose-600 hover:text-white border border-rose-200 hover:bg-rose-600 rounded text-[10px] font-bold py-1.5 px-3 self-end mt-4 flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3 mr-1" /> Remove Profile
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab: Gallery CRUD */}
              {activeTab === 'gallery' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-zinc-100 pb-3">
                    Campus Life Gallery images (Total: {gallery.length})
                  </h2>

                  <form onSubmit={handleCreateGallery} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <p className="text-[11px] uppercase tracking-wider font-extrabold text-brand-blue">Add Campus / Event Frame</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Image URL</label>
                        <input
                          type="text"
                          value={newGallery.url}
                          onChange={e => setNewGallery({ ...newGallery, url: e.target.value })}
                          placeholder="e.g. https://images.unsplash.com/..."
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Category Group</label>
                        <select
                          value={newGallery.category}
                          onChange={e => setNewGallery({ ...newGallery, category: e.target.value as any })}
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        >
                          <option value="Campus">Campus Infrastructure</option>
                          <option value="Activities">Student Activities</option>
                          <option value="Awards">Annual Awards</option>
                          <option value="Classroom">Classroom & labs</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Image Caption</label>
                      <input
                        type="text"
                        value={newGallery.caption}
                        onChange={e => setNewGallery({ ...newGallery, caption: e.target.value })}
                        placeholder="Detail the location or occasion description..."
                        className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Publish Frame to Gallery
                    </button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {gallery.map((g) => (
                      <div key={g.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-xs bg-zinc-50 flex gap-3 p-2 items-center">
                        <img
                          referrerPolicy="no-referrer"
                          src={g.url}
                          alt={g.caption}
                          className="w-20 h-20 object-cover rounded-lg shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="bg-brand-blue/5 border border-brand-blue/10 px-2 py-0.5 rounded text-[8px] font-extrabold uppercase text-brand-blue">
                            {g.category}
                          </span>
                          <p className="text-[10px] text-zinc-700 font-semibold line-clamp-2 mt-1">{g.caption}</p>
                          <button
                            onClick={() => handleDeleteGallery(g.id)}
                            className="text-[10px] text-rose-600 hover:underline font-bold mt-2.5 tracking-wide block"
                          >
                            Delete photo
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab: Blogs / Newsroom CRUD */}
              {activeTab === 'blogs' && (
                <div className="space-y-8 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-light-100 pb-3">
                    Academic Newsroom & Revision Blogs (Total: {blogs.length})
                  </h2>

                  <form onSubmit={handleCreateBlog} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <p className="text-[11px] uppercase tracking-wider font-extrabold text-brand-blue">Write Academic Blog / News Flash</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Article Title</label>
                        <input
                          type="text"
                          value={newBlog.title}
                          onChange={e => setNewBlog({ ...newBlog, title: e.target.value })}
                          placeholder="e.g. Organic Chemistry reaction map tactics..."
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Author Credit Detail</label>
                        <input
                          type="text"
                          value={newBlog.author}
                          onChange={e => setNewBlog({ ...newBlog, author: e.target.value })}
                          placeholder="e.g. Dr. Sudhanshu Sharma (Dean Physics)"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Banner Image URL</label>
                        <input
                          type="text"
                          value={newBlog.image}
                          onChange={e => setNewBlog({ ...newBlog, image: e.target.value })}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Topic Tags (Comma-separated)</label>
                        <input
                          type="text"
                          value={tagsStr}
                          onChange={e => setTagsStr(e.target.value)}
                          placeholder="JEE 2026, Chemistry, Revision"
                          className="w-full border border-slate-200 p-2 rounded text-xs bg-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Brief Excerpt/Summary</label>
                      <input
                        type="text"
                        value={newBlog.excerpt}
                        onChange={e => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                        placeholder="A short summary detailing the syllabus scope of this post..."
                        className="w-full border border-slate-200 p-2 rounded text-xs bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-500 uppercase font-bold mb-1">Complete markdown Content</label>
                      <textarea
                        value={newBlog.content}
                        onChange={e => setNewBlog({ ...newBlog, content: e.target.value })}
                        placeholder="Detailed article curriculum content with standard section outlines..."
                        className="w-full border border-slate-200 p-3 text-xs bg-white rounded h-40 font-mono"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-brand-blue hover:bg-brand-blue-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
                    >
                      Publish Article to Feed
                    </button>
                  </form>

                  <div className="space-y-4">
                    {blogs.map((b) => (
                      <div key={b.id} className="p-4 border border-zinc-200 rounded-xl hover:bg-slate-50 flex justify-between items-center bg-white shadow-xs">
                        <div>
                          <h3 className="text-xs font-bold text-slate-800">{b.title}</h3>
                          <span className="text-[10px] text-zinc-400 font-semibold">Author: {b.author} | Date: {b.date}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteBlog(b.id)}
                          className="text-rose-600 hover:text-white border border-rose-200 hover:bg-rose-600 p-2 rounded"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab: Admissions viewer */}
              {activeTab === 'admissions' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-3">
                    Active Student Admission Applications (Total: {admissions.length})
                  </h2>

                  <div className="space-y-4">
                    {admissions.length === 0 ? (
                      <p className="text-xs font-semibold text-slate-500 text-center py-6">
                        No admissions applications registered in the database yet.
                      </p>
                    ) : (
                      admissions.map((adm) => (
                        <div key={adm.id} className="p-5 border border-slate-200 rounded-xl bg-slate-50 relative flex flex-col justify-between">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200 pb-3 mb-4 gap-2">
                            <div>
                              <h3 className="text-xs font-extrabold text-brand-blue">{adm.studentName}</h3>
                              <p className="text-[9px] text-zinc-400 mt-0.5">Applied: {new Date(adm.createdAt).toLocaleString()} | DOB: {adm.dateOfBirth}</p>
                            </div>
                            <span className={`px-2.5 py-1 text-[9px] font-black uppercase rounded-full ${
                              adm.status === 'approved' ? 'bg-emerald-100 text-emerald-850' :
                              adm.status === 'rejected' ? 'bg-rose-100 text-rose-850' :
                              'bg-amber-100 text-amber-850'
                            }`}>
                              {adm.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-3 text-slate-700">
                            <p><strong>Father Name:</strong> {adm.fatherName}</p>
                            <p><strong>Target Course Key:</strong> <span className="font-mono bg-white px-2 py-0.5 rounded border">{adm.targetCourse}</span></p>
                            <p><strong>Mobile:</strong> {adm.phone}</p>
                            <p><strong>Email Address:</strong> {adm.email}</p>
                            <p className="sm:col-span-2"><strong>Academic Background Score:</strong> {adm.previousAcademicScore}</p>
                            <p className="sm:col-span-2 text-zinc-600"><strong>Notes / Remarks:</strong> {adm.remarks}</p>
                          </div>

                          {adm.status === 'pending' && (
                            <div className="flex gap-2 justify-end mt-4">
                              <button
                                onClick={() => handleSetAdmissionStatus(adm.id, 'approved')}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3.5 py-2 rounded uppercase cursor-pointer"
                              >
                                Approve Admission
                              </button>
                              <button
                                onClick={() => handleSetAdmissionStatus(adm.id, 'rejected')}
                                className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] px-3.5 py-2 rounded uppercase cursor-pointer"
                              >
                                Reject Proposal
                              </button>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Tab: Enquiries viewer */}
              {activeTab === 'enquiries' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-light-100 pb-3">
                    Broad Academic Enquiries (Total: {enquiries.length})
                  </h2>

                  <div className="space-y-4">
                    {enquiries.length === 0 ? (
                      <p className="text-xs text-slate-500 font-semibold text-center py-6">
                        No counselor enquiries registered.
                      </p>
                    ) : (
                      enquiries.map((e) => (
                        <div key={e.id} className="p-4 border border-slate-200 rounded-xl bg-white flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="text-xs font-extrabold text-slate-800">{e.name}</h4>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${e.status === 'new' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-500'}`}>
                                {e.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-500">Contact: {e.phone} | {e.email}</p>
                            <p className="text-xs text-slate-700 font-semibold bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-2 max-w-2xl leading-relaxed">
                              "{e.message}"
                            </p>
                            <p className="text-[9px] text-zinc-400 mt-1">Syllabus Segment of Concern: <strong>{e.courseCategory}</strong> | Sent: {new Date(e.timestamp).toLocaleString()}</p>
                          </div>

                          {e.status === 'new' && (
                            <button
                              onClick={() => handleSetEnquiryStatus(e.id)}
                              className="bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-[9px] px-3 py-2 rounded uppercase shrink-0 cursor-pointer"
                            >
                              Arrest/Address
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Tab: Newsletters list */}
              {activeTab === 'newsletters' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-3">
                    Newsletter Subscribers list (Total: {subscribers.length})
                  </h2>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <p className="text-xs text-slate-600 mb-4 font-semibold leading-relaxed">
                      Download email list for promotional campaigns or send newsletters regarding test-series updates.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {subscribers.map((sub, index) => (
                        <div key={index} className="bg-white p-3.5 rounded-lg border border-slate-200 flex justify-between items-center text-xs">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-brand-green" />
                            <strong className="text-slate-800 font-semibold">{sub.email}</strong>
                          </div>
                          <span className="text-[10px] text-zinc-450 uppercase">
                            {new Date(sub.subscribedAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
