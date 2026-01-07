import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingState {
  hasSeenOnboarding: boolean;
  checkOnboardingStatus: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasSeenOnboarding: false,

  checkOnboardingStatus: async () => {
    try {
      const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
      set({ hasSeenOnboarding: hasSeenOnboarding === 'true' });
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      set({ hasSeenOnboarding: false });
    }
  },

  completeOnboarding: async () => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      set({ hasSeenOnboarding: true });
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  },
}));