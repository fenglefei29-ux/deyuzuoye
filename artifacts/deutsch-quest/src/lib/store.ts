import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Mistake {
  id: string;
  question: string;
  correctAnswer: string;
  userAnswer: string;
}

export interface Profile {
  name: string;
  level: 'S' | 'A' | null;
  avatarId: string;
  unlockedModules: string[];
}

interface GameState {
  profile: Profile;
  mistakes: Mistake[];
  setProfile: (profile: Partial<Profile>) => void;
  addMistake: (mistake: Mistake) => void;
  removeMistake: (id: string) => void;
  unlockModule: (moduleId: string) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      profile: {
        name: '',
        level: null,
        avatarId: '1',
        unlockedModules: [],
      },
      mistakes: [],
      setProfile: (profileUpdates) =>
        set((state) => ({
          profile: { ...state.profile, ...profileUpdates },
        })),
      addMistake: (mistake) =>
        set((state) => ({
          mistakes: [...state.mistakes, mistake],
        })),
      removeMistake: (id) =>
        set((state) => ({
          mistakes: state.mistakes.filter((m) => m.id !== id),
        })),
      unlockModule: (moduleId) =>
        set((state) => ({
          profile: {
            ...state.profile,
            unlockedModules: state.profile.unlockedModules.includes(moduleId)
              ? state.profile.unlockedModules
              : [...state.profile.unlockedModules, moduleId],
          },
        })),
    }),
    {
      name: 'deutsch-quest-storage',
    }
  )
);
