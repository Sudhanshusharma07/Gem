/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: '20mb', extended: true }));

// Ensure the local assets directory exists for uploading results sheets
const ASSETS_DIR = path.join(process.cwd(), 'assets');
if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

// Serve assets directory statically
app.use('/assets', express.static(ASSETS_DIR));

// Endpoint to upload a flyer image as base64 and save it to Assets folder
app.post('/api/upload-flyer', (req, res) => {
  const { filename, base64 } = req.body;
  if (!filename || !base64) {
    return res.status(400).json({ message: 'Filename and base64 data are required.' });
  }

  try {
    // Strip header metadata if present (e.g. data:image/png;base64,)
    const base64Data = base64.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    
    // Ensure safe clean filename
    const safeFilename = path.basename(filename);
    const targetPath = path.join(ASSETS_DIR, safeFilename);

    fs.writeFileSync(targetPath, buffer);
    console.log(`Saved uploaded physical flyer: ${targetPath}`);
    res.json({ success: true, url: `/assets/${safeFilename}?t=${Date.now()}` });
  } catch (error: any) {
    console.error('Error saving uploaded flyer:', error);
    res.status(500).json({ message: 'Failed to write flyer file.', error: error.message });
  }
});

// Ensure the local data directory exists for persistent storage
const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helpers to read/write JSON files cleanly
function readDataFile<T>(filename: string, defaultValue: T): T {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), 'utf-8');
    return defaultValue;
  }
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as T;
  } catch (err) {
    console.error(`Error reading ${filename}, resetting to default:`, err);
    return defaultValue;
  }
}

function writeDataFile<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing to database file ${filename}:`, err);
  }
}

// Ensure files are primed with awesome educational portal mock data
const initialCourses = [
  {
    id: 'course-jee-pinnacle',
    name: 'JEE Pinnacle Program (Main + Advanced)',
    category: 'JEE',
    duration: '2 Years (Class XI & XII)',
    description: 'Our flagship classroom program containing rigorous physical lectures, comprehensive study modules, and intensive all-India mock tests tailored for targeting IIT admissions.',
    price: 12000,
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    features: ['300+ lecturing hours', 'Personal Mentorship', 'All-India National Test Series', 'Daily Doubt Clearing Panels']
  },
  {
    id: 'course-neet-prime',
    name: 'NEET Prime Medical Achiever Batch',
    category: 'NEET',
    duration: '1 Year (Repeater/Dropper & Class XII)',
    description: 'Highly acclaimed course featuring immersive diagrams, deep conceptual chemistry drills, and high-frequency biology question pools mapping precisely to the NCERT guidelines.',
    price: 11000,
    subjects: ['Physics', 'Chemistry', 'Biology (Botany + Zoology)'],
    features: ['High-yield NCERT mapped modules', 'OMR-based weekly simulation trials', 'Weekly analysis dashboards', 'Anatomy visualizations']
  },
  {
    id: 'course-foundation-genesis',
    name: 'Genesis Foundation Program (Class IX & X)',
    category: 'Foundation',
    duration: '2 Years Board + Olympiad Prep',
    description: 'Fosters analytical curiosity and strengthens base concepts in mathematics and science, building an early strategic edge for NTSE, JSTSE, and future national exams.',
    price: 7500,
    subjects: ['Mathematics', 'Science (Phy/Chem/Bio)', 'Social Sciences', 'Mental Ability'],
    features: ['Board exam absolute mastery', 'Olympiad specialization streams', 'Logical reasoning development', 'Stress-free positive learning model']
  },
  {
    id: 'course-online-hybrid',
    name: 'GEM Live National Hybrid Crash Course',
    category: 'Online',
    duration: '3 Months Final Lap Boost',
    description: 'Interactive high-definition livestreamed concept lectures combined with active real-time doubt solving chat and digital books for remote smart study before final admissions.',
    price: 3500,
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
    features: ['Daily interactive sessions', '24/7 digital chat solver access', 'Recorded replays with speed control', 'Chapter-wise digital testing banks']
  }
];

const initialResults = [
  { rollNumber: 'GEM202601', name: 'Kabir Mehta', exam: 'JEE Advanced', rank: 'AIR 4', score: '328/360', status: 'Qualified' },
  { rollNumber: 'GEM202602', name: 'Aarav Singhal', exam: 'NEET UG', rank: 'AIR 12', score: '715/720', status: 'Qualified' },
  { rollNumber: 'GEM202603', name: 'Meera Iyer', exam: 'JEE Main', rank: '99.99 %ile', score: '295/300', status: 'Qualified' },
  { rollNumber: 'GEM202604', name: 'Ananya Deshmukh', exam: 'NEET UG', rank: 'AIR 58', score: '702/720', status: 'Qualified' },
  { rollNumber: 'GEM202605', name: 'Rohan Sharma', exam: 'JEE Advanced', rank: 'AIR 104', score: '290/360', status: 'Qualified' }
];

const initialToppers = [
  {
    id: 't-1',
    name: 'Kabir Mehta',
    score: 'AIR 4',
    exam: 'JEE Advanced 2025',
    year: '2025',
    testimonial: 'Joining Gem Classes transformed my systematic approach. The mentors focused heavily on basic core physics concepts which simplified extremely complex advance-level questions. The constant analysis of my mistakes helped me top JEE.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 't-2',
    name: 'Aarav Singhal',
    score: 'AIR 12',
    exam: 'NEET UG 2025',
    year: '2025',
    testimonial: 'The weekly bio mock tests at GEM aligned exactly with NCERT. Biology faculties mentored me on key mistakes and our Chemistry teachers taught short formulas that saved maximum time in the final competitive exam.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 't-3',
    name: 'Meera Iyer',
    score: '99.99 Percentile',
    exam: 'JEE Main 2025',
    year: '2025',
    testimonial: 'I cannot thank the teachers enough! The online portal allowed me to analyze my time-distribution per subject. The customized Olympiad sheets built standard logical reasoning which helped me achieve 99.99 percentile.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80'
  }
];

const initialNotifications = [
  { id: 'notif-1', date: '2026-06-08', text: 'GEM Scholarship Admission Test (G-SAT) registrations are now officially open for next season batches! Earn up to 90% waiver.', type: 'General', important: true },
  { id: 'notif-2', date: '2026-06-05', text: 'Exclusive NEET UG Mock Test-12 answer keys and detailed conceptual video explanations uploaded to student portal.', type: 'Exam', important: false },
  { id: 'notif-3', date: '2026-06-02', text: 'Important announcement: JEE Advanced pinnacle physical batches schedule rearranged for next Monday. Check your batch codes.', type: 'Batch', important: true },
  { id: 'notif-4', date: '2026-05-30', text: 'Hearty congratulations to GEM students on topping international science Olympiads this month! We continue the golden run.', type: 'Result', important: false }
];

const initialBlogs = [
  {
    id: 'b-1',
    title: 'Top Physics Strategies to Conquer JEE Advanced: Time Allocation & Smart Drills',
    excerpt: 'Deeply master JEE Advanced Mechanics and Electrodynamics. Learn how analyzing errors on mock-tests can double your core performance score.',
    content: `JEE Advanced demands much more than basic speed; it evaluates the depth of logic and your understanding of core physical principles. Many candidates try to memorize complex patterns instead of standard derivations. 

### 1. Shift Your Study Priority to Concepts
The absolute core of JEE Advanced consists of:
- **Rotational Dynamics**: Work with Torque equations, Angular Momentum conservation, and Combined Translation-Rotation.
- **Electrodynamics**: Maximize Gauss's Law, Faraday's Induction, and AC transients.
- **Thermodynamics & Waves**: High-yield sections with fewer variables.

### 2. Implement the "Mistake Log" Protocol
Keep a strict error journal. Whenever you answer a mock-question incorrectly:
1. Copy the exact question.
2. Note the core conceptual trap (e.g., "forgot to account for ground friction limit").
3. Solve it again from completely empty scratch paper 48-hours later to reinforce memory.

This simple routine separates AIR-level rankers from general qualifiers. Focus on conceptual clarity, stay calm, and practice daily.`,
    author: 'Dr. Vivek Swaim (Senior Physics HOD)',
    date: '2026-06-07',
    tags: ['JEE Prep', 'Physics', 'IIT Secret'],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'b-2',
    title: 'How to Master Organic Chemistry Reaction Networks for NEET 2026',
    excerpt: 'An elite breakdown of name reactions, catalyst rules, and memorization tips to convert tricky synthesis questions into fast free marks.',
    content: `Organic chemistry represents a massive portion of NEET. While it looks overwhelming at first glance with hundreds of catalysts, a structural roadmap makes compiling reactions systematic.

### 1. The Core Backbone: Name Reactions
Create a master chart of the classical Name Reactions:
- **Aldol Condensation & Cannizzaro**: High conceptual traps regarding alpha-hydrogen presence.
- **Williamson Ether Synthesis**: Watch for SN2 steric constraints.
- **Hoffmann Bromamide Degradation**: Amine conversions with carbon-chain step downs.

### 2. Visualize with Dynamic Chain Roadmaps
Instead of reading reactions linearly, design a sequence map:
Start with an Alkane, convert it to an Alkynehide, synthesize an Alcohol, oxidize it to an Aldehyde, and ultimately react it to yield a Carboxylic Acid.

Once you have drawn these roadmaps, your brain will recognize patterns in NEET immediately. Good luck with your medical prep!`,
    author: 'Prof. S. R. Chhatwal (Organic Chemistry Head)',
    date: '2026-06-04',
    tags: ['NEET Prep', 'Chemistry', 'NCERT Boost'],
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=800&auto=format&fit=crop&q=80'
  }
];

const initialGallery = [
  { id: 'g-1', url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80', caption: 'GEM state-of-the-art interactive smart lecture amphitheater at Kotputli Behror locality Main campus.', category: 'Campus' },
  { id: 'g-2', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80', caption: 'High school students performing precision mechanics experiments during Board Science Practical Camp.', category: 'Activities' },
  { id: 'g-3', url: 'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800&auto=format&fit=crop&q=80', caption: 'Annual Topper felicitation ceremony honoring top ranks with gold medals and family blessings.', category: 'Awards' },
  { id: 'g-4', url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&auto=format&fit=crop&q=80', caption: 'Peer cooperative study sessions and 1-on-1 feedback panels overseen by senior doubt faculties.', category: 'Classroom' }
];

const initialAdmissions = [
  {
    id: 'adm-demo1',
    studentName: 'Rohan Deshmukh',
    email: 'rohan.d@gmail.com',
    phone: '9876543210',
    dateOfBirth: '2010-04-12',
    fatherName: 'Milind Deshmukh',
    targetCourse: 'course-jee-pinnacle',
    previousAcademicScore: '95% in Class X Boards',
    remarks: 'Seeking offline board batch with scholarship adjustment.',
    status: 'approved',
    createdAt: '2026-06-08T10:00:00Z'
  }
];

const initialEnquiries = [
  {
    id: 'enq-demo1',
    name: 'Suresh Patel',
    email: 'suresh.patel@yahoo.com',
    phone: '9888877776',
    courseCategory: 'NEET',
    message: 'We are seeking info on medical repeaters fees, hostel services nearby, and if any scholarship test is planned next week.',
    timestamp: '2026-06-09T08:30:00Z',
    status: 'new'
  }
];

const initialSubscribers = [
  { email: 'sudhanshusharma00123@gmail.com', subscribedAt: '2026-06-09T11:42:25Z' }
];

const initialEStore = [
  {
    id: 'item-1',
    title: 'GEM JEE Mains + Advanced Comprehensive Physics Series (Set of 6 Books)',
    description: 'Expertly written volumes with graded problems (Level-1, Level-2, Level-3), descriptive theories, and 20 years past questions with micro-hints.',
    category: 'book',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    features: ['6 complete modules', 'Covers Mechanics to Modern Physics', 'High-Yield Formula Handbooks included']
  },
  {
    id: 'item-2',
    title: 'All-India Medical NEET Mock Assessment Test Series (30 Full-Length Papers)',
    description: 'Printed test papers set designed strictly on National exam OMR standards with deep NCERT coverage and self-rating analytics reports.',
    category: 'test-series',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    features: ['30 Full-length mock papers', 'OMR sheets included', 'Complete video breakdown access']
  },
  {
    id: 'item-3',
    title: 'GEM Strategic Organic Chemistry Handbooks & Reaction Maps',
    description: 'Ultra-portable pocket revision guides illustrating catalyst networks, stereochemical guidelines, and crucial naming reaction flowcharts.',
    category: 'notes',
    price: 499,
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    features: ['Pocket size portability', 'Water-resistant synthesis tree maps', 'Quick memory Mnemonics and traps']
  }
];

// Lazy-load Gemini AI API Client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      try {
        aiClient = new GoogleGenAI({ apiKey: key });
        console.log('Gemini AI initialized successfully.');
      } catch (err) {
        console.error('Error during Gemini SDK load:', err);
      }
    }
  }
  return aiClient;
}

// REST GET API endpoints mapping local JSON files
app.get('/api/courses', (req, res) => {
  const data = readDataFile('courses.json', initialCourses);
  res.json(data);
});

app.post('/api/courses', (req, res) => {
  const list = readDataFile('courses.json', initialCourses);
  const newCourse = { id: `course-${Date.now()}`, ...req.body };
  list.unshift(newCourse);
  writeDataFile('courses.json', list);
  res.status(201).json(newCourse);
});

app.put('/api/courses/:id', (req, res) => {
  const list = readDataFile('courses.json', initialCourses);
  const index = list.findIndex(c => c.id === req.params.id);
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('courses.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Course not found' });
  }
});

app.delete('/api/courses/:id', (req, res) => {
  const list = readDataFile('courses.json', initialCourses);
  const filtered = list.filter(c => c.id !== req.params.id);
  writeDataFile('courses.json', filtered);
  res.json({ success: true });
});

// Toppers Endpoints
app.get('/api/toppers', (req, res) => {
  res.json(readDataFile('toppers.json', initialToppers));
});

app.post('/api/toppers', (req, res) => {
  const list = readDataFile('toppers.json', initialToppers);
  const newTopper = { id: `t-${Date.now()}`, ...req.body };
  list.unshift(newTopper);
  writeDataFile('toppers.json', list);
  res.status(201).json(newTopper);
});

app.put('/api/toppers/:id', (req, res) => {
  const list = readDataFile('toppers.json', initialToppers);
  const index = list.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('toppers.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Topper not found' });
  }
});

app.delete('/api/toppers/:id', (req, res) => {
  const list = readDataFile('toppers.json', initialToppers);
  const filtered = list.filter(t => t.id !== req.params.id);
  writeDataFile('toppers.json', filtered);
  res.json({ success: true });
});

// Results Endpoints (Search roll number)
app.get('/api/results', (req, res) => {
  res.json(readDataFile('results.json', initialResults));
});

app.get('/api/results/search', (req, res) => {
  const list = readDataFile('results.json', initialResults);
  const roll = (req.query.rollNumber as string || '').trim().toLowerCase();
  const found = list.find(r => r.rollNumber.trim().toLowerCase() === roll);
  if (found) {
    res.json(found);
  } else {
    res.status(404).json({ message: 'Roll number not found. Ensure the correct ID is entered (e.g., GEM202601).' });
  }
});

app.post('/api/results', (req, res) => {
  const list = readDataFile('results.json', initialResults);
  const newResult = { ...req.body };
  // Check duplicate roll number
  const exists = list.some(r => r.rollNumber.trim().toLowerCase() === newResult.rollNumber.trim().toLowerCase());
  if (exists) {
    return res.status(400).json({ message: 'Roll number already exists' });
  }
  list.unshift(newResult);
  writeDataFile('results.json', list);
  res.status(201).json(newResult);
});

app.put('/api/results/:rollNumber', (req, res) => {
  const list = readDataFile('results.json', initialResults);
  const index = list.findIndex(r => r.rollNumber.toLowerCase() === req.params.rollNumber.toLowerCase());
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('results.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Result record not found' });
  }
});

app.delete('/api/results/:rollNumber', (req, res) => {
  const list = readDataFile('results.json', initialResults);
  const filtered = list.filter(r => r.rollNumber.toLowerCase() !== req.params.rollNumber.toLowerCase());
  writeDataFile('results.json', filtered);
  res.json({ success: true });
});

// Notifications
app.get('/api/notifications', (req, res) => {
  res.json(readDataFile('notifications.json', initialNotifications));
});

app.post('/api/notifications', (req, res) => {
  const list = readDataFile('notifications.json', initialNotifications);
  const newNotif = { id: `notif-${Date.now()}`, ...req.body, date: new Date().toISOString().split('T')[0] };
  list.unshift(newNotif);
  writeDataFile('notifications.json', list);
  res.status(201).json(newNotif);
});

app.put('/api/notifications/:id', (req, res) => {
  const list = readDataFile('notifications.json', initialNotifications);
  const index = list.findIndex(n => n.id === req.params.id);
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('notifications.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Notification not found' });
  }
});

app.delete('/api/notifications/:id', (req, res) => {
  const list = readDataFile('notifications.json', initialNotifications);
  const filtered = list.filter(n => n.id !== req.params.id);
  writeDataFile('notifications.json', filtered);
  res.json({ success: true });
});

// Blogs Endpoints
app.get('/api/blogs', (req, res) => {
  res.json(readDataFile('blogs.json', initialBlogs));
});

app.post('/api/blogs', (req, res) => {
  const list = readDataFile('blogs.json', initialBlogs);
  const newBlog = { id: `b-${Date.now()}`, ...req.body, date: new Date().toISOString().split('T')[0] };
  list.unshift(newBlog);
  writeDataFile('blogs.json', list);
  res.status(201).json(newBlog);
});

app.put('/api/blogs/:id', (req, res) => {
  const list = readDataFile('blogs.json', initialBlogs);
  const index = list.findIndex(b => b.id === req.params.id);
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('blogs.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Blog article not found' });
  }
});

app.delete('/api/blogs/:id', (req, res) => {
  const list = readDataFile('blogs.json', initialBlogs);
  const filtered = list.filter(b => b.id !== req.params.id);
  writeDataFile('blogs.json', filtered);
  res.json({ success: true });
});

// Gallery Endpoints
app.get('/api/gallery', (req, res) => {
  res.json(readDataFile('gallery.json', initialGallery));
});

app.post('/api/gallery', (req, res) => {
  const list = readDataFile('gallery.json', initialGallery);
  const newImg = { id: `g-${Date.now()}`, ...req.body };
  list.unshift(newImg);
  writeDataFile('gallery.json', list);
  res.status(201).json(newImg);
});

app.put('/api/gallery/:id', (req, res) => {
  const list = readDataFile('gallery.json', initialGallery);
  const index = list.findIndex(g => g.id === req.params.id);
  if (index !== -1) {
    list[index] = { ...list[index], ...req.body };
    writeDataFile('gallery.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Gallery item not found' });
  }
});

app.delete('/api/gallery/:id', (req, res) => {
  const list = readDataFile('gallery.json', initialGallery);
  const filtered = list.filter(g => g.id !== req.params.id);
  writeDataFile('gallery.json', filtered);
  res.json({ success: true });
});

// Admissions Endpoints (Admin access & Student registration submit)
app.get('/api/admissions', (req, res) => {
  res.json(readDataFile('admissions.json', initialAdmissions));
});

app.post('/api/admissions', (req, res) => {
  const list = readDataFile('admissions.json', initialAdmissions);
  const newAdmission = {
    id: `adm-${Date.now()}`,
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  list.unshift(newAdmission);
  writeDataFile('admissions.json', list);
  res.status(201).json(newAdmission);
});

app.patch('/api/admissions/:id/status', (req, res) => {
  const list = readDataFile('admissions.json', initialAdmissions);
  const index = list.findIndex(a => a.id === req.params.id);
  if (index !== -1) {
    list[index].status = req.body.status;
    writeDataFile('admissions.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Admission form not found' });
  }
});

// Enquiries Endpoints
app.get('/api/enquiries', (req, res) => {
  res.json(readDataFile('enquiries.json', initialEnquiries));
});

app.post('/api/enquiries', (req, res) => {
  const list = readDataFile('enquiries.json', initialEnquiries);
  const newEnq = {
    id: `enq-${Date.now()}`,
    ...req.body,
    timestamp: new Date().toISOString(),
    status: 'new'
  };
  list.unshift(newEnq);
  writeDataFile('enquiries.json', list);
  res.status(201).json(newEnq);
});

app.patch('/api/enquiries/:id', (req, res) => {
  const list = readDataFile('enquiries.json', initialEnquiries);
  const index = list.findIndex(e => e.id === req.params.id);
  if (index !== -1) {
    list[index].status = req.body.status || 'addressed';
    writeDataFile('enquiries.json', list);
    res.json(list[index]);
  } else {
    res.status(404).json({ message: 'Enquiry not found' });
  }
});

// Subscribers newsletter
app.get('/api/subscribers', (req, res) => {
  res.json(readDataFile('subscribers.json', initialSubscribers));
});

app.post('/api/subscribers', (req, res) => {
  const list = readDataFile('subscribers.json', initialSubscribers);
  const email = (req.body.email || '').trim().toLowerCase();
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }
  const exists = list.some(s => s.email.toLowerCase() === email);
  if (exists) {
    return res.json({ success: true, message: 'Already subscribed!' });
  }
  const newSub = { email, subscribedAt: new Date().toISOString() };
  list.push(newSub);
  writeDataFile('subscribers.json', list);
  res.status(201).json({ success: true, message: 'Subscribed successfully!' });
});

// E-Store
app.get('/api/estore', (req, res) => {
  res.json(readDataFile('estore.json', initialEStore));
});

// Auth Simulation APIs
app.post('/api/auth/student-login', (req, res) => {
  const { email, name, phone } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email context is required' });
  }
  // Generate student profile
  const st: any = {
    id: `student-${Buffer.from(email).toString('base64').substring(0, 10)}`,
    name: name || email.split('@')[0],
    email: email.toLowerCase(),
    phone: phone || '+91 9587886161',
    rollNumber: 'GEM2026' + String(Math.floor(10 + Math.random() * 90)),
    accessToken: `mock-jwt-st-${Date.now()}`
  };
  res.json(st);
});

app.post('/api/auth/admin-login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'gemadmin123') {
    res.json({
      id: 'admin-1',
      name: 'Dr. Sudhanshu Sharma (Academic Dean)',
      email: 'sudhanshusharma00123@gmail.com',
      role: 'admin',
      token: 'mock-jwt-admin-secret-gate'
    });
  } else {
    res.status(401).json({ message: 'Incorrect credentials! Try (Username: admin, Password: gemadmin123).' });
  }
});

// Server-side Gemini AI chatbot advisor endpoint
app.post('/api/chatbot', async (req, res) => {
  const { message, chatHistory = [], studentProfile } = req.body;

  if (!message || message.trim() === '') {
    return res.status(400).json({ message: 'Message text is required' });
  }

  // Guidelines context for Gemini to behave as an elite Academic Coaching Counselor at Gem Classes.
  const promptContext = `
You are the "GEM AI Academic Advisor", a senior tutoring mentor and course specialist at Gem Classes (the leading coaching academy for JEE, NEET, Olympiads, and Foundation programs, modeled after elite academies like Allen/Resonance).
Be encouraging, professional, and knowledgeable about competitive exams (IIT JEE Main & Advanced, NEET UG medical, NTSE boards base prep).

Information about Gem Classes:
- Major Courses we offer:
  1. JEE Pinnacle Program (Main + Advanced): Intensive 2-Year physical classroom batch. Fees: 1,20,000 INR (Up to 90% GSAT scholarships).
  2. NEET Prime Medical Achiever: 1-Year droppers & high-yield fasttrack batch mapping exact NCERT botany/zoology. Fees: 1,10,000 INR.
  3. Genesis Foundation Program: Class IX & X boards + NTSE base building. Fee: 75,000 INR.
  4. GEM Live National Hybrid Crash Course: Dynamic remote streaming, doubt app, and testing portal. Fee: 35,000 INR.
- Scholarship Test: G-SAT exam (GEM Scholarship Admission Test). Conducted on Sundays. Up to 90% tuition waiver!
- Toppers highlights: Kabir Mehta (AIR 4, JEE Advanced 2025), Aarav Singhal (AIR 12, NEET UG 2025), Meera Iyer (99.99 Percentile, JEE Main 2025).
- E-store offers top Physics reference books (Set of 6 books for 1,899 INR), NEET Mock sets (30 papers with OMR for 2,499 INR), and organic reaction cards (499 INR).

Student profiles contextual info: ${studentProfile ? JSON.stringify(studentProfile) : 'Guest user seeking course options'}.

Strict constraints on your tone:
1. Speak as a mature, humble, brilliant human advisor. Never sound robotic or generic.
2. Provide strategic feedback: if they ask about physics or maths, suggest structured concepts (e.g. Newton Laws, rotational momentum, NCERT diagrams, isomerism).
3. Do not formulate wild links. Invite them to register in GEM admissions or submit an Enquiry if they need host plans or direct representative talk.
4. Keep answers concise, helpful, and organized using beautiful clean markdown lists.

Student Message: "${message}"
`;

  try {
    const ai = getAi();
    if (ai) {
      // Use the official @google/genai SDK format
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptContext,
      });

      const responseText = response.text;
      return res.json({ response: responseText });
    }
  } catch (error) {
    console.error('Error with server-side Gemini generation:', error);
  }

  // Fallback Rule-Based Educator Agent if API key is not ready or fails
  console.log('Using robust custom rule-based educational advisor chatbot fallback.');
  let reply = '';
  const msg = message.toLowerCase();

  if (msg.includes('fee') || msg.includes('price') || msg.includes('cost')) {
    reply = `At **Gem Classes**, we believe in accessibility and reward talent. Here is our direct pricing overview:
- **JEE Pinnacle 2-Yr Classroom**: ₹1,20,000 per year (Up to 90% scholarship available).
- **NEET Prime Medical (1-Yr)**: ₹1,10,000 (NCERT comprehensive curriculum).
- **Genesis Foundation (Class IX-X)**: ₹75,000 (Early analytical base & boards prep).
- **GEM Live Hybrid Online**: ₹35,000 (Comprehensive interactive crash track).

I highly recommend booking our upcoming **G-SAT Exam (GEM Scholarship Admission Test)** on Sunday to earn significant fee reductions (up to 90% waiver)! Would you like me to guide you to the Admissions Form or scholarship slots?`;
  } else if (msg.includes('jee') || msg.includes('iit') || msg.includes('engineering') || msg.includes('math')) {
    reply = `Excellent! Targeting IITs requires structured strategic discipline:
1. **Core Priority**: Solidify Rotational Mechanics, Electrodynamics & Calculus early in your Class XI prep.
2. **Mistake Logs**: For JEE Advanced, maintain a strict journal for multi-option correct questions.
3. **Practice**: GEM Pinnacle program provides 300+ lecturing hours, weekly rank booster drills, and mock testing matching the exact IIT-Madras test pattern.

Our Pinnacle topper, **Kabir Mehta**, scored **AIR 4** in JEE Advanced 2025 using these exact methods. Would you like to check out our customized JEE Study Materials in the **E-Store**?`;
  } else if (msg.includes('neet') || msg.includes('medical') || msg.includes('doctor') || msg.includes('biology') || msg.includes('chem')) {
    reply = `Studying for NEET UG requires absolute NCERT line-by-line recollection, particularly in Botany & Zoology.
- **NEET Prime Achiever Course** features simulated OMR mock trials matching official NTA constraints.
- We have separate dedicated physics doubt counters to help medical aspirants master calculations.
- Our top star **Aarav Singhal** achieved **AIR 12** in NEET 2025 with a score of **715/720**!

We also provide a set of **30 Full-Length Printed Mock Papers and OMR sheets** for ₹2,499 in our E-Store. Would you like to schedule an Admissions slot?`;
  } else if (msg.includes('scholarship') || msg.includes('gsat') || msg.includes('test') || msg.includes('discount')) {
    reply = `We host the **G-SAT (GEM Scholarship Admission Test)** on national Sundays. It is an online-or-offline analytical assessment covering Mental Ability, General Science, and Mathematics.
- **Top waiver**: Up to 90% off on all JEE/NEET premium physical batches!
- **Waiver Tiers**: 90% for AIR toppers, 50% for 95%+ board scores, and graded waivers based on G-SAT analytics.

You can easily fill out the **Admission Form** and mention 'G-SAT Intent' in the remarks!`;
  } else {
    reply = `Welcome to **Gem Classes**! I am your AI Academic Advisor. 🌟

How can I guide your medical or engineering dream today?
- **"What are the batch fees?"**
- **"How can I prepare for JEE Advanced Physics?"**
- **"Tell me about the G-SAT Scholarship Test."**

Feel free to ask any conceptual question, or let me know if you would like me to assist you with enrolling in a course!`;
  }

  res.json({ response: reply });
});

// Setup Vite as middleware for development, ensuring proper fallback on production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GEM Full-Stack Server running securely on http://localhost:${PORT}`);
  });
}

startServer();
