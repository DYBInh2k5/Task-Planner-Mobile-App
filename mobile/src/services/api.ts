import axios from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PROD_API_URL = 'https://task-planner-backend-iota.vercel.app/api';
const DEV_API_URL = Platform.select({
  android: 'http://10.0.2.2:3000/api',
  default: 'http://localhost:3000/api',
});

const BASE_URL = __DEV__ ? DEV_API_URL : PROD_API_URL;

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      // Navigate to login screen
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (name: string, email: string, password: string) =>
    api.post('/auth/register', { name, email, password }),
  
  getProfile: () =>
    api.get('/auth/me'),

  updatePreferences: (payload: { name?: string; preferences?: any }) =>
    api.put('/auth/preferences', payload),
};

// Task API
export const taskAPI = {
  getTasks: (params?: any) =>
    api.get('/tasks', { params }),
  
  createTask: (task: any) =>
    api.post('/tasks', task),
  
  updateTask: (id: number, updates: any) =>
    api.put(`/tasks/${id}`, updates),
  
  deleteTask: (id: number) =>
    api.delete(`/tasks/${id}`),
  
  getTaskStats: () =>
    api.get('/tasks/stats'),
};

// Study Plan API
export const studyPlanAPI = {
  getStudyPlans: (params?: any) =>
    api.get('/study-plans', { params }),

  getStudyPlan: (id: number) =>
    api.get(`/study-plans/${id}`),
  
  createStudyPlan: (plan: any) =>
    api.post('/study-plans', plan),
  
  updateStudyPlan: (id: number, updates: any) =>
    api.put(`/study-plans/${id}`, updates),
  
  deleteStudyPlan: (id: number) =>
    api.delete(`/study-plans/${id}`),
  
  addSession: (planId: number, session: any) =>
    api.post(`/study-plans/${planId}/sessions`, session),
  
  completeSession: (planId: number, sessionId: number, notes?: string) =>
    api.put(`/study-plans/${planId}/sessions/${sessionId}/complete`, { notes }),

  deleteSession: (planId: number, sessionId: number) =>
    api.delete(`/study-plans/${planId}/sessions/${sessionId}`),
};

// Dashboard API
export const dashboardAPI = {
  getSummary: () => api.get('/dashboard'),
};

export default api;