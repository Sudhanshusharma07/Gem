/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Course,
  Topper,
  Result,
  NotificationItem,
  Blog,
  GalleryImage,
  AdmissionSubmit,
  Enquiry,
  EStoreItem,
  Student
} from './types';

// Client-side helper to make API requests to our server, falling back to local mocks if server is temporarily starting up
async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const url = path.startsWith('/api') ? path : `/api${path}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      },
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || `Server status error: ${res.status}`);
    }
    return await res.json() as T;
  } catch (error) {
    console.error(`API fetch error on path: ${url}. details:`, error);
    throw error;
  }
}

export const dataService = {
  // Courses API
  async getCourses(): Promise<Course[]> {
    return fetchApi<Course[]>('/courses');
  },
  async addCourse(course: Omit<Course, 'id'>): Promise<Course> {
    return fetchApi<Course>('/courses', {
      method: 'POST',
      body: JSON.stringify(course)
    });
  },
  async updateCourse(id: string, course: Partial<Course>): Promise<Course> {
    return fetchApi<Course>(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(course)
    });
  },
  async deleteCourse(id: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/courses/${id}`, {
      method: 'DELETE'
    });
  },

  // Toppers API
  async getToppers(): Promise<Topper[]> {
    return fetchApi<Topper[]>('/toppers');
  },
  async addTopper(topper: Omit<Topper, 'id'>): Promise<Topper> {
    return fetchApi<Topper>('/toppers', {
      method: 'POST',
      body: JSON.stringify(topper)
    });
  },
  async updateTopper(id: string, topper: Partial<Topper>): Promise<Topper> {
    return fetchApi<Topper>(`/toppers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(topper)
    });
  },
  async deleteTopper(id: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/toppers/${id}`, {
      method: 'DELETE'
    });
  },

  // Results API
  async getResults(): Promise<Result[]> {
    return fetchApi<Result[]>('/results');
  },
  async searchResult(rollNumber: string): Promise<Result> {
    return fetchApi<Result>(`/results/search?rollNumber=${encodeURIComponent(rollNumber)}`);
  },
  async addResult(result: Result): Promise<Result> {
    return fetchApi<Result>('/results', {
      method: 'POST',
      body: JSON.stringify(result)
    });
  },
  async updateResult(rollNumber: string, result: Partial<Result>): Promise<Result> {
    return fetchApi<Result>(`/results/${encodeURIComponent(rollNumber)}`, {
      method: 'PUT',
      body: JSON.stringify(result)
    });
  },
  async deleteResult(rollNumber: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/results/${encodeURIComponent(rollNumber)}`, {
      method: 'DELETE'
    });
  },

  // Notifications API
  async getNotifications(): Promise<NotificationItem[]> {
    return fetchApi<NotificationItem[]>('/notifications');
  },
  async addNotification(text: string, type: NotificationItem['type'], important: boolean): Promise<NotificationItem> {
    return fetchApi<NotificationItem>('/notifications', {
      method: 'POST',
      body: JSON.stringify({ text, type, important })
    });
  },
  async updateNotification(id: string, notification: Partial<NotificationItem>): Promise<NotificationItem> {
    return fetchApi<NotificationItem>(`/notifications/${id}`, {
      method: 'PUT',
      body: JSON.stringify(notification)
    });
  },
  async deleteNotification(id: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/notifications/${id}`, {
      method: 'DELETE'
    });
  },

  // Blogs API
  async getBlogs(): Promise<Blog[]> {
    return fetchApi<Blog[]>('/blogs');
  },
  async addBlog(blog: Omit<Blog, 'id' | 'date'>): Promise<Blog> {
    return fetchApi<Blog>('/blogs', {
      method: 'POST',
      body: JSON.stringify(blog)
    });
  },
  async updateBlog(id: string, blog: Partial<Blog>): Promise<Blog> {
    return fetchApi<Blog>(`/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(blog)
    });
  },
  async deleteBlog(id: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/blogs/${id}`, {
      method: 'DELETE'
    });
  },

  // Gallery API
  async getGallery(): Promise<GalleryImage[]> {
    return fetchApi<GalleryImage[]>('/gallery');
  },
  async addGalleryItem(item: Omit<GalleryImage, 'id'>): Promise<GalleryImage> {
    return fetchApi<GalleryImage>('/gallery', {
      method: 'POST',
      body: JSON.stringify(item)
    });
  },
  async updateGalleryItem(id: string, item: Partial<GalleryImage>): Promise<GalleryImage> {
    return fetchApi<GalleryImage>(`/gallery/${id}`, {
      method: 'PUT',
      body: JSON.stringify(item)
    });
  },
  async deleteGalleryItem(id: string): Promise<{ success: boolean }> {
    return fetchApi<{ success: boolean }>(`/gallery/${id}`, {
      method: 'DELETE'
    });
  },

  // Admissions API
  async getAdmissions(): Promise<AdmissionSubmit[]> {
    return fetchApi<AdmissionSubmit[]>('/admissions');
  },
  async submitAdmission(form: Omit<AdmissionSubmit, 'id' | 'status' | 'createdAt'>): Promise<AdmissionSubmit> {
    return fetchApi<AdmissionSubmit>('/admissions', {
      method: 'POST',
      body: JSON.stringify(form)
    });
  },
  async updateAdmissionStatus(id: string, status: AdmissionSubmit['status']): Promise<AdmissionSubmit> {
    return fetchApi<AdmissionSubmit>(`/admissions/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  // Enquiries API
  async getEnquiries(): Promise<Enquiry[]> {
    return fetchApi<Enquiry[]>('/enquiries');
  },
  async submitEnquiry(form: Omit<Enquiry, 'id' | 'timestamp' | 'status'>): Promise<Enquiry> {
    return fetchApi<Enquiry>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(form)
    });
  },
  async updateEnquiryStatus(id: string, status: Enquiry['status']): Promise<Enquiry> {
    return fetchApi<Enquiry>(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  // Subscribers Newsletter
  async subscribeNewsletter(email: string): Promise<{ success: boolean, message: string }> {
    return fetchApi<{ success: boolean, message: string }>('/subscribers', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },
  async getSubscribers(): Promise<{ email: string, subscribedAt: string }[]> {
    return fetchApi<{ email: string, subscribedAt: string }[]>('/subscribers');
  },

  // E-Store Items API
  async getEStoreItems(): Promise<EStoreItem[]> {
    return fetchApi<EStoreItem[]>('/estore');
  },

  // Authentication Mock integrations
  async loginStudent(email: string, name?: string, phone?: string): Promise<Student> {
    return fetchApi<Student>('/auth/student-login', {
      method: 'POST',
      body: JSON.stringify({ email, name, phone })
    });
  },
  async loginAdmin(username: string, password: string): Promise<{ id: string, name: string, email: string, role: string, token: string }> {
    return fetchApi<{ id: string, name: string, email: string, role: string, token: string }>('/auth/admin-login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
  },

  // General chat bot queries linking server endpoint (and hence Gemini API if available)
  async queryChatbot(message: string, currentStudent?: Student | null): Promise<string> {
    const res = await fetchApi<{ response: string }>('/chatbot', {
      method: 'POST',
      body: JSON.stringify({
        message,
        studentProfile: currentStudent ? { name: currentStudent.name, email: currentStudent.email, roll: currentStudent.rollNumber } : null
      })
    });
    return res.response;
  }
};
