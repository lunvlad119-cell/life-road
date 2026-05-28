import { create } from 'zustand';
import type { Lang } from './i18n';

export type Theme = 'dark' | 'light';

export const MAX_FREE_MEMORIES = 3;

export interface WeatherData {
  temp: number;
  feelsLike: number;
  description: string;
  icon: string;
  windSpeed: number;
  humidity: number;
  clouds: number;
  main: string;
  cityName: string;
  sunrise: number;
  sunset: number;
}

export interface RouteStep {
  id: number;
  title: string;
  description: string;
  duration: string;
  icon: string;
  completed: boolean;
  tip?: string;
}

export interface Memory {
  id: string;
  city: string;
  date: string;
  weather: string;
  temp: number;
  vibe: string;
  routeTitle: string;
  photo?: string;
  steps: RouteStep[];
  points: number;
}

export interface Achievement {
  id: string;
  unlocked: boolean;
}

interface AppState {
  // Theme
  theme: Theme;
  setTheme: (t: Theme) => void;

  // Navigation
  activeTab: 'home' | 'explore' | 'library' | 'vibe' | 'profile';
  setActiveTab: (tab: AppState['activeTab']) => void;

  // Language
  lang: Lang;
  setLang: (lang: Lang) => void;

  // Weather
  weather: WeatherData | null;
  setWeather: (w: WeatherData) => void;
  weatherCity: string;
  setWeatherCity: (c: string) => void;

  // Create flow
  showCreateFlow: boolean;
  setShowCreateFlow: (v: boolean) => void;
  createStep: number;
  setCreateStep: (s: number) => void;
  selectedCity: string;
  setSelectedCity: (c: string) => void;
  selectedTime: string;
  setSelectedTime: (t: string) => void;
  selectedEnergy: string;
  setSelectedEnergy: (e: string) => void;
  selectedCompany: string;
  setSelectedCompany: (c: string) => void;
  selectedBudget: string;
  setSelectedBudget: (b: string) => void;
  selectedVibe: string;
  setSelectedVibe: (v: string) => void;

  // Active route
  activeRoute: RouteStep[] | null;
  setActiveRoute: (r: RouteStep[] | null) => void;
  showRoute: boolean;
  setShowRoute: (v: boolean) => void;
  routeCity: string;
  setRouteCity: (c: string) => void;
  routeTitle: string;
  setRouteTitle: (t: string) => void;

  // Completion
  showCompletion: boolean;
  setShowCompletion: (v: boolean) => void;
  lastEarnedPoints: number;
  setLastEarnedPoints: (p: number) => void;

  // Library / Memories - with hard limit
  memories: Memory[];
  canSaveMemory: () => boolean;
  addMemory: (m: Memory) => boolean; // Returns false if limit reached
  deleteMemory: (id: string) => void;
  updateMemoryPhoto: (id: string, photo: string) => void;

  // Limit warning
  showLimitWarning: boolean;
  setShowLimitWarning: (v: boolean) => void;

  // Profile
  profileName: string;
  setProfileName: (n: string) => void;
  profileAvatar: string | null;
  setProfileAvatar: (a: string | null) => void;
  totalPoints: number;
  addPoints: (p: number) => void;
  routesCompleted: number;
  incrementRoutes: () => void;
  discoveries: number;
  addDiscovery: () => void;

  // Achievements
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;

  // Generating
  isGenerating: boolean;
  setIsGenerating: (v: boolean) => void;

  // Daily mini-routes
  dailyCycleStart: number;
  setDailyCycleStart: (t: number) => void;
  dailySelectedId: string | null; // which mini-route was chosen this cycle
  setDailySelectedId: (id: string | null) => void;

  // Reset create flow
  resetCreateFlow: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  theme: 'dark',
  setTheme: (t) => set({ theme: t }),

  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),

  lang: 'en',
  setLang: (lang) => set({ lang }),

  weather: null,
  setWeather: (w) => set({ weather: w }),
  weatherCity: '',
  setWeatherCity: (c) => set({ weatherCity: c }),

  showCreateFlow: false,
  setShowCreateFlow: (v) => set({ showCreateFlow: v, createStep: 0 }),
  createStep: 0,
  setCreateStep: (s) => set({ createStep: s }),
  selectedCity: '',
  setSelectedCity: (c) => set({ selectedCity: c }),
  selectedTime: '',
  setSelectedTime: (t) => set({ selectedTime: t }),
  selectedEnergy: '',
  setSelectedEnergy: (e) => set({ selectedEnergy: e }),
  selectedCompany: '',
  setSelectedCompany: (c) => set({ selectedCompany: c }),
  selectedBudget: '',
  setSelectedBudget: (b) => set({ selectedBudget: b }),
  selectedVibe: '',
  setSelectedVibe: (v) => set({ selectedVibe: v }),

  activeRoute: null,
  setActiveRoute: (r) => set({ activeRoute: r }),
  showRoute: false,
  setShowRoute: (v) => set({ showRoute: v }),
  routeCity: '',
  setRouteCity: (c) => set({ routeCity: c }),
  routeTitle: '',
  setRouteTitle: (t) => set({ routeTitle: t }),

  showCompletion: false,
  setShowCompletion: (v) => set({ showCompletion: v }),
  lastEarnedPoints: 0,
  setLastEarnedPoints: (p) => set({ lastEarnedPoints: p }),

  memories: [],
  canSaveMemory: () => get().memories.length < MAX_FREE_MEMORIES,
  addMemory: (m) => {
    const state = get();
    if (state.memories.length >= MAX_FREE_MEMORIES) {
      set({ showLimitWarning: true });
      return false;
    }
    set({ memories: [m, ...state.memories] });
    return true;
  },
  deleteMemory: (id) => set((s) => ({ memories: s.memories.filter(m => m.id !== id) })),
  updateMemoryPhoto: (id, photo) => set((s) => ({
    memories: s.memories.map(m => m.id === id ? { ...m, photo } : m)
  })),

  showLimitWarning: false,
  setShowLimitWarning: (v) => set({ showLimitWarning: v }),

  profileName: 'Explorer',
  setProfileName: (n) => set({ profileName: n }),
  profileAvatar: null,
  setProfileAvatar: (a) => set({ profileAvatar: a }),
  totalPoints: 0,
  addPoints: (p) => set((s) => ({ totalPoints: s.totalPoints + p })),
  routesCompleted: 0,
  incrementRoutes: () => set((s) => ({ routesCompleted: s.routesCompleted + 1 })),
  discoveries: 0,
  addDiscovery: () => set((s) => ({ discoveries: s.discoveries + 1 })),

  achievements: [
    { id: 'nightexplorer', unlocked: false },
    { id: 'rainwalker', unlocked: false },
    { id: 'sunsethunter', unlocked: false },
    { id: 'coffeelover', unlocked: false },
    { id: 'citydiscoverer', unlocked: false },
  ],
  unlockAchievement: (id) => set((s) => ({
    achievements: s.achievements.map(a => a.id === id ? { ...a, unlocked: true } : a)
  })),

  isGenerating: false,
  setIsGenerating: (v) => set({ isGenerating: v }),

  dailyCycleStart: 0,
  setDailyCycleStart: (t) => set({ dailyCycleStart: t }),
  dailySelectedId: null,
  setDailySelectedId: (id) => set({ dailySelectedId: id }),

  resetCreateFlow: () => set({
    selectedCity: '',
    selectedTime: '',
    selectedEnergy: '',
    selectedCompany: '',
    selectedBudget: '',
    selectedVibe: '',
    createStep: 0,
  }),
}));
