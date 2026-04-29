import { create } from "zustand";
import type { AgentStep, AgentStatus, Itinerary, ReviewData, TripHistoryItem, TripInput, TravelPlanResponse } from "./types";
import { INITIAL_AGENTS, DEMO_HISTORY } from "./demoData";

export type Phase = "landing" | "planning" | "searching" | "reviewing" | "building" | "result";

interface TravelmateState {
  phase: Phase;
  sessionId: string | null;
  tripInput: TripInput | null;
  travelPlan: TravelPlanResponse | null;
  agents: AgentStep[];
  logs: string[];
  retryCount: number;
  reviewData: ReviewData | null;
  itinerary: Itinerary | null;
  history: TripHistoryItem[];
  userName: string;
  userEmail: string;

  setPhase: (p: Phase) => void;
  setSessionId: (s: string | null) => void;
  setTripInput: (t: TripInput | null) => void;
  setTravelPlan: (p: TravelPlanResponse | null) => void;
  resetAgents: () => void;
  setAgentStatus: (id: string, status: AgentStatus, message?: string) => void;
  addLog: (line: string) => void;
  clearLogs: () => void;
  incrementRetry: () => void;
  resetRetry: () => void;
  setReviewData: (r: ReviewData | null) => void;
  setItinerary: (i: Itinerary | null) => void;
  addHistory: (h: TripHistoryItem) => void;
  removeHistory: (id: string) => void;
  setUserName: (name: string) => void;
  setUserEmail: (email: string) => void;
  resetAll: () => void;
}

export const useTravelmate = create<TravelmateState>((set) => {
  // Load user data from localStorage
  const savedUserName = localStorage.getItem("travelmate_userName") || "Hamid";
  const savedUserEmail = localStorage.getItem("travelmate_userEmail") || "hamid@journey.com";

  return {
    phase: "landing",
    sessionId: null,
    tripInput: null,
    travelPlan: null,
    agents: INITIAL_AGENTS,
    logs: [],
    retryCount: 0,
    reviewData: null,
    itinerary: null,
    history: DEMO_HISTORY,
    userName: savedUserName,
    userEmail: savedUserEmail,

    setPhase: (phase) => set({ phase }),
    setSessionId: (sessionId) => set({ sessionId }),
    setTripInput: (tripInput) => set({ tripInput }),
    setTravelPlan: (travelPlan) => set({ travelPlan }),
    resetAgents: () => set({ agents: INITIAL_AGENTS.map((a) => ({ ...a, status: "waiting", message: undefined })) }),
    setAgentStatus: (id, status, message) =>
      set((s) => ({
        agents: s.agents.map((a) => (a.id === id ? { ...a, status, message: message ?? a.message } : a)),
      })),
    addLog: (line) =>
      set((s) => ({ logs: [...s.logs.slice(-99), line] })),
    clearLogs: () => set({ logs: [] }),
    incrementRetry: () => set((s) => ({ retryCount: s.retryCount + 1 })),
    resetRetry: () => set({ retryCount: 0 }),
    setReviewData: (reviewData) => set({ reviewData }),
    setItinerary: (itinerary) => set({ itinerary }),
    addHistory: (h) => set((s) => ({ history: [h, ...s.history] })),
    removeHistory: (id) => set((s) => ({ history: s.history.filter((t) => t.id !== id) })),
    setUserName: (name) => {
      localStorage.setItem("travelmate_userName", name);
      set({ userName: name });
    },
    setUserEmail: (email) => {
      localStorage.setItem("travelmate_userEmail", email);
      set({ userEmail: email });
    },
    resetAll: () =>
      set({
        phase: "landing",
        sessionId: null,
        tripInput: null,
        travelPlan: null,
        agents: INITIAL_AGENTS.map((a) => ({ ...a, status: "waiting", message: undefined })),
        logs: [],
        retryCount: 0,
        reviewData: null,
        itinerary: null,
      }),
  };
});
