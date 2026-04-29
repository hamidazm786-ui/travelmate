/**
 * Demo SSE simulation. The real backend would be at http://localhost:8000.
 * This produces realistic timing for the 8-agent pipeline + budget retry.
 */
import { DEMO_ACTIVITIES, DEMO_FLIGHTS, DEMO_HOTELS } from "./demoData";
import type { ReviewData } from "./types";

export type StreamEvent =
  | { type: "agent_start"; agent: string; message?: string }
  | { type: "agent_done"; agent: string; message: string }
  | { type: "agent_error"; agent: string; message: string }
  | { type: "budget_retry"; message: string }
  | { type: "log"; line: string }
  | { type: "awaiting_review"; data: ReviewData }
  | { type: "complete" };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const rand = (min: number, max: number) => min + Math.random() * (max - min);

interface RunOptions {
  destination: string;
  origin: string;
  budget: number;
  travelers: number;
  onEvent: (e: StreamEvent) => void;
  signal?: AbortSignal;
}

export async function runDemoPipeline({ destination, origin, budget, travelers, onEvent, signal }: RunOptions) {
  const check = () => { if (signal?.aborted) throw new Error("aborted"); };

  const seq = async (id: string, msg: string, doneMsg: string, ms = rand(900, 1500)) => {
    check();
    onEvent({ type: "agent_start", agent: id, message: msg });
    onEvent({ type: "log", line: `[${id}] ${msg}` });
    await wait(ms); check();
    onEvent({ type: "agent_done", agent: id, message: doneMsg });
    onEvent({ type: "log", line: `[${id}] ✓ ${doneMsg}` });
  };

  try {
    await seq("intent_parser",  `Parsing intent: ${origin} → ${destination}`, `Intent locked · ${travelers} traveler(s)`);
    await seq("profile_loader", "Loading user profile from memory store",      "Profile loaded · style preferences applied");
    await seq("budget_checker", `Validating budget $${budget}`,                 `Budget feasible · target spend ~$${Math.round(budget * 0.92)}`);

    // parallel block
    onEvent({ type: "log", line: "[parallel] launching flight + hotel + activities in parallel" });
    onEvent({ type: "agent_start", agent: "flight_search",     message: "Searching flights" });
    onEvent({ type: "agent_start", agent: "hotel_search",      message: "Searching hotels" });
    onEvent({ type: "agent_start", agent: "activities_search", message: "Searching activities" });

    await Promise.all([
      (async () => {
        await wait(rand(1100, 1700)); check();
        onEvent({ type: "agent_done", agent: "flight_search", message: "Found Emirates $890, Qatar $720, Turkish $640" });
        onEvent({ type: "log", line: "[flight_search] ✓ 3 carriers, best $640" });
      })(),
      (async () => {
        await wait(rand(900, 1500)); check();
        onEvent({ type: "agent_done", agent: "hotel_search", message: "Found Park Hyatt $380, Granbell $180, APA $95" });
        onEvent({ type: "log", line: "[hotel_search] ✓ 3 hotels, range $95–$380" });
      })(),
      (async () => {
        await wait(rand(800, 1400)); check();
        onEvent({ type: "agent_done", agent: "activities_search", message: "Curated 5 experiences across food, culture, art" });
        onEvent({ type: "log", line: "[activities_search] ✓ 5 experiences" });
      })(),
    ]);

    // Budget retry simulation when budget is tight
    if (budget < 2500) {
      onEvent({ type: "budget_retry", message: "Estimated cost over budget — retry 1/3" });
      onEvent({ type: "log", line: "[budget_loop] retry 1/3 — searching cheaper combinations" });
      await wait(rand(900, 1300)); check();
      onEvent({ type: "log", line: "[budget_loop] ✓ recovered $340 by adjusting hotel tier" });
    }

    await seq("itinerary_builder", "Composing day-by-day plan",                "7-day itinerary drafted · 18 activities");
    await seq("memory_saver",      "Persisting trip & preferences",            "Saved to memory store");

    const reviewData: ReviewData = {
      flights: DEMO_FLIGHTS,
      hotels: DEMO_HOTELS,
      activities: DEMO_ACTIVITIES,
      budget: { total: budget, spent_estimate: Math.round(budget * 0.92), currency: "USD" },
    };
    onEvent({ type: "awaiting_review", data: reviewData });
    onEvent({ type: "complete" });
  } catch (e) {
    if ((e as Error).message !== "aborted") throw e;
  }
}
