import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  verifyToken: (token) => api.get('/auth/verify', {
    headers: { Authorization: `Bearer ${token}` }
  }),
};

// Course API
export const courseAPI = {
  getAllCourses: () => api.get('/courses'),
  getCourseById: (id) => api.get(`/courses/${id}`),
  getCoursesByCategory: (categoryId) => api.get(`/courses/category/${categoryId}`),
  getCoursesByDifficulty: (difficulty) => api.get(`/courses/difficulty/${difficulty}`),
  getMandatoryCourses: () => api.get('/courses/mandatory'),
  searchCourses: (keyword) => api.get(`/courses/search?keyword=${keyword}`),
  getAllCategories: () => api.get('/courses/categories'),
  getCategoryById: (id) => api.get(`/courses/categories/${id}`),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  getUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

// Exam API
export const examAPI = {
  getExams: () => api.get('/exams'),
  getExamById: (id) => api.get(`/exams/${id}`),
  startExam: (examId) => api.post(`/exams/${examId}/start`),
  submitExam: (examId, answers) => api.post(`/exams/${examId}/submit`, { answers }),
  getExamResults: (examId) => api.get(`/exams/${examId}/results`),
};

// Certificate API
export const certificateAPI = {
  getCertificates: () => api.get('/certificates'),
  getCertificateById: (id) => api.get(`/certificates/${id}`),
  downloadCertificate: (id) => api.get(`/certificates/${id}/download`, {
    responseType: 'blob'
  }),
  verifyCertificate: (verificationCode) => api.get(`/certificates/verify/${verificationCode}`),
};

export default api;
