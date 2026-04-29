export type TravelStyle = "budget" | "comfort" | "luxury";
export type TripType = "leisure" | "adventure" | "business" | "family" | "romantic";
export type BudgetLevel = "budget" | "moderate" | "luxury";

export interface TripInput {
  destination: string;
  origin: string;
  start_date: string;
  end_date: string;
  budget: number;
  currency: string;
  travelers: number;
  interests: string[];
  travel_style: TravelStyle;
  user_id: string;
}

// ── Backend Request/Response Types ──────────────────────────
export interface TravelQueryRequest {
  origin: string;
  destination: string;
  departure_date: string;
  return_date: string;
  travelers: number;
  budget_usd: number;
  budget_level: BudgetLevel;
  trip_type: TripType;
  extra_notes?: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
  travel_context?: TravelQueryRequest;
  session_id?: string;
}

export interface ChatResponse {
  reply: string;
  sources: string[];
  llm_used: string;
  session_id?: string;
}

export interface FlightResult {
  airline: string;
  route: string;
  estimated_price_usd: number;
  duration?: string;
  notes?: string;
}

export interface HotelResult {
  name: string;
  location: string;
  price_per_night_usd: number;
  rating?: number;
  amenities: string[];
  notes?: string;
}

export interface ActivityResult {
  name: string;
  category: string;
  estimated_cost_usd: number;
  duration?: string;
  description?: string;
}

export interface SearchRequest {
  origin: string;
  destination: string;
  departure_date: string;
  return_date: string;
  budget_level: BudgetLevel;
  trip_type: TripType;
}

export interface SearchResultsResponse {
  destination: string;
  flights: FlightResult[];
  hotels: HotelResult[];
  activities: ActivityResult[];
  search_sources: string[];
}

export interface DayPlan {
  day: number;
  date: string;
  morning: string;
  afternoon: string;
  evening: string;
  estimated_daily_cost_usd: number;
}

export interface TravelPlanResponse {
  destination: string;
  origin: string;
  duration_days: number;
  travelers: number;
  total_estimated_cost_usd: number;
  budget_usd: number;
  budget_level: string;
  trip_type: string;
  summary: string;
  highlights: string[];
  flights: FlightResult[];
  hotels: HotelResult[];
  activities: ActivityResult[];
  day_by_day: DayPlan[];
  tips: string[];
  llm_used: string;
  search_sources: string[];
}

export interface FileAnalysisResponse {
  filename: string;
  file_type: string;
  extracted_text: string;
  travel_insights: string;
  detected_destinations: string[];
  detected_dates: string[];
  llm_used: string;
}

export interface FileAnalysisRequest {
  file: File;
}

export type AgentStatus = "waiting" | "running" | "done" | "error" | "retrying";

export interface AgentStep {
  id: string;
  name: string;
  color: string;
  status: AgentStatus;
  message?: string;
  parallel?: boolean;
}

export interface FlightOption {
  id: string;
  airline: string;
  flight_number: string;
  depart_time: string;
  arrive_time: string;
  duration: string;
  stops: number;
  cabin: string;
  price: number;
}

export interface HotelOption {
  id: string;
  name: string;
  stars: number;
  location: string;
  amenities: string[];
  rating: number;
  reviews: number;
  price_per_night: number;
}

export interface ActivityOption {
  id: string;
  name: string;
  category: string;
  description: string;
  duration: string;
  best_time: string;
  location: string;
  price: number;
}

export interface ReviewData {
  flights: FlightOption[];
  hotels: HotelOption[];
  activities: ActivityOption[];
  budget: { total: number; spent_estimate: number; currency: string };
}

export interface ItineraryActivity {
  time: string;
  name: string;
  category: "food" | "culture" | "transport" | "leisure" | "nature";
  location: string;
  notes?: string;
  price: number;
}

export interface ItineraryDay {
  day: number;
  date: string;
  title: string;
  weather: string;
  weather_icon: string;
  activities: ItineraryActivity[];
}

export interface Itinerary {
  destination: string;
  start_date: string;
  end_date: string;
  total_cost: number;
  budget: number;
  flight_summary: string;
  hotel_summary: string;
  experiences_count: number;
  first_experience: string;
  days: ItineraryDay[];
  tips: string[];
}

export interface TripHistoryItem {
  id: string;
  destination: string;
  start_date: string;
  end_date: string;
  total_cost: number;
  travel_style: TravelStyle;
  cover?: string;
}
