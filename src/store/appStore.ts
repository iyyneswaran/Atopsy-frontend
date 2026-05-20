import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface Investigation {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  leadInvestigatorId?: string;
}

interface AppState {
  // Global State
  activeInvestigation: Investigation | null;
  setActiveInvestigation: (inv: Investigation | null) => void;
  
  // Real-time AI processing state (global for the active case)
  processingStatus: {
    isActive: boolean;
    stage: string;
    progress: number;
    message: string;
  };
  setProcessingStatus: (status: Partial<AppState['processingStatus']>) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeInvestigation: null,
      setActiveInvestigation: (inv) => set({ activeInvestigation: inv }),
      
      processingStatus: {
        isActive: false,
        stage: 'IDLE',
        progress: 0,
        message: ''
      },
      setProcessingStatus: (status) => set((state) => ({ 
        processingStatus: { ...state.processingStatus, ...status } 
      })),
    }),
    {
      name: 'atopsy-storage',
      partialize: (state) => ({ activeInvestigation: state.activeInvestigation }),
    }
  )
);
