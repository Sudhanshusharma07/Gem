/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  name: string;
  category: 'JEE' | 'NEET' | 'Foundation' | 'Online';
  duration: string;
  description: string;
  price?: number;
  subjects: string[];
  features: string[];
}

export interface Topper {
  id: string;
  name: string;
  score: string;
  exam: string;
  year: string;
  testimonial: string;
  image: string;
}

export interface Result {
  rollNumber: string;
  name: string;
  exam: string;
  rank: string;
  score: string;
  status: string;
}

export interface NotificationItem {
  id: string;
  date: string;
  text: string;
  type: 'General' | 'Batch' | 'Exam' | 'Result';
  important: boolean;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: 'Campus' | 'Activities' | 'Awards' | 'Classroom';
}

export interface AdmissionSubmit {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  fatherName: string;
  targetCourse: string;
  previousAcademicScore: string;
  remarks: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseCategory: string;
  message: string;
  timestamp: string;
  status: 'new' | 'addressed';
}

export interface Subscriber {
  email: string;
  subscribedAt: string;
}

export interface EStoreItem {
  id: string;
  title: string;
  description: string;
  category: 'book' | 'test-series' | 'notes';
  price: number;
  image: string;
  rating: number;
  features: string[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  rollNumber?: string;
  targetCourse?: string;
  accessToken?: string;
}
