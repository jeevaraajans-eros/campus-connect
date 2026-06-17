import axios from 'axios';

// 1. Base Configuration
const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// 2. Automatic Header Injection
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Attaching JWT token as requested
    req.headers.Authorization = `Bearer ${token}`; 
  }
  return req;
});

// 3. Centralized Functions
export const authAPI = {
  login: (email, password) => API.post('/auth/login', { email, password }),
  signup: (data) => API.post('/auth/signup', data)
};

export const attendanceAPI = {
  getReport: () => API.get('/attendance/report')
};

export const notesAPI = {
  getMyNotes: () => API.get('/notes/my-notes')
};

export const qaAPI = {
  getQuestions: () => API.get('/qa/questions'),
  ask: (data) => API.post('/qa/question', data),
  answer: (data) => API.post('/qa/answer', data)
};

// Staff APIs
export const staffAPI = {
  markAttendance: (data) => API.post('/attendance/mark', data),
  getClassStudents: (classId) => API.get(`/attendance/class/${classId}`),
  uploadNotes: (formData) => API.post('/notes/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  createClass: (data) => API.post('/classes/create', data),
  assignStudents: (data) => API.post('/classes/assign-students', data),
  getClasses: () => API.get('/admin/my-classes'), // Wait, is there a route for staff classes? We might need one or just get all students.
  getAllStudents: () => API.get('/admin/users') // Admin route, maybe staff can use it? Role middleware checks list. Let's see later.
};

export default API;
