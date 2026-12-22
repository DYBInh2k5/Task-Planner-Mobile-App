import { create } from 'zustand';
import { studyPlanAPI } from '../services/api';

export interface StudySession {
  id: number;
  topic: string;
  duration: number;
  completed: boolean;
  notes?: string;
  createdAt?: string;
  completedAt?: string;
}

export interface StudyPlan {
  id: number;
  title: string;
  description?: string;
  subject: string;
  startDate: string;
  endDate: string;
  dailyGoal: number;
  sessions: StudySession[];
  progress: {
    totalSessions: number;
    completedSessions: number;
    totalMinutes: number;
    studiedMinutes: number;
  };
  status: 'active' | 'completed' | 'paused' | 'cancelled';
}

interface StudyPlanState {
  studyPlans: StudyPlan[];
  isLoading: boolean;
  error: string | null;
  fetchStudyPlans: (filters?: any) => Promise<void>;
  createStudyPlan: (plan: Partial<StudyPlan>) => Promise<void>;
  deleteStudyPlan: (id: number) => Promise<void>;
  addSession: (planId: number, session: { topic: string; duration: number; notes?: string }) => Promise<void>;
  completeSession: (planId: number, sessionId: number, notes?: string) => Promise<void>;
  deleteSession: (planId: number, sessionId: number) => Promise<void>;
}

export const useStudyPlanStore = create<StudyPlanState>((set, get) => ({
  studyPlans: [],
  isLoading: false,
  error: null,

  fetchStudyPlans: async (filters = {}) => {
    set({ isLoading: true, error: null });
    try {
      const response = await studyPlanAPI.getStudyPlans(filters);
      set({ studyPlans: response.data.studyPlans || [], isLoading: false });
    } catch (error: any) {
      set({
        error: error.response?.data?.error || 'Lỗi khi tải kế hoạch học tập',
        isLoading: false,
      });
    }
  },

  createStudyPlan: async (plan) => {
    set({ isLoading: true, error: null });
    try {
      const response = await studyPlanAPI.createStudyPlan(plan);
      set((state) => ({
        studyPlans: [response.data, ...state.studyPlans],
        isLoading: false,
      }));
    } catch (error: any) {
      set({
        error: error.response?.data?.error || 'Lỗi khi tạo kế hoạch học tập',
        isLoading: false,
      });
      throw error;
    }
  },

  deleteStudyPlan: async (id) => {
    await studyPlanAPI.deleteStudyPlan(id);
    set((state) => ({
      studyPlans: state.studyPlans.filter((p) => p.id !== id),
    }));
  },

  addSession: async (planId, session) => {
    await studyPlanAPI.addSession(planId, session);
    await get().fetchStudyPlans();
  },

  completeSession: async (planId, sessionId, notes) => {
    await studyPlanAPI.completeSession(planId, sessionId, notes);
    await get().fetchStudyPlans();
  },

  deleteSession: async (planId, sessionId) => {
    await studyPlanAPI.deleteSession(planId, sessionId);
    await get().fetchStudyPlans();
  },
}));
