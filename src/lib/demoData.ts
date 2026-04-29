import type { AgentStep, FlightOption, HotelOption, ActivityOption, Itinerary, TripHistoryItem } from "./types";

export const INITIAL_AGENTS: AgentStep[] = [
  { id: "intent_parser",     name: "Intent Parser",     color: "#c4a46b", status: "waiting" },
  { id: "profile_loader",    name: "Profile Loader",    color: "#8a9bd0", status: "waiting" },
  { id: "budget_checker",    name: "Budget Checker",    color: "#d4af70", status: "waiting" },
  { id: "flight_search",     name: "Flight Search",     color: "#7fb3a3", status: "waiting", parallel: true },
  { id: "hotel_search",      name: "Hotel Search",      color: "#c98b5e", status: "waiting", parallel: true },
  { id: "activities_search", name: "Activities Search", color: "#a78bd9", status: "waiting", parallel: true },
  { id: "itinerary_builder", name: "Itinerary Builder", color: "#e0c074", status: "waiting" },
  { id: "memory_saver",      name: "Memory Saver",      color: "#9e9080", status: "waiting" },
];

export const DEMO_FLIGHTS: FlightOption[] = [
  { id: "f1", airline: "Emirates",      flight_number: "EK 312", depart_time: "21:30", arrive_time: "16:45", duration: "11h 45m", stops: 0, cabin: "Economy", price: 890 },
  { id: "f2", airline: "Qatar Airways", flight_number: "QR 808", depart_time: "10:15", arrive_time: "08:20", duration: "13h 05m", stops: 1, cabin: "Economy", price: 720 },
  { id: "f3", airline: "Turkish",       flight_number: "TK 198", depart_time: "18:40", arrive_time: "19:55", duration: "14h 15m", stops: 1, cabin: "Economy", price: 640 },
];

export const DEMO_HOTELS: HotelOption[] = [
  { id: "h1", name: "Park Hyatt Tokyo",     stars: 5, location: "Shinjuku",  amenities: ["Pool","Spa","Gym","Concierge"], rating: 9.4, reviews: 1820, price_per_night: 380 },
  { id: "h2", name: "Granbell Shibuya",     stars: 4, location: "Shibuya",   amenities: ["Gym","Bar","Workspace"],         rating: 8.6, reviews: 940,  price_per_night: 180 },
  { id: "h3", name: "APA Hotel Asakusa",    stars: 3, location: "Asakusa",   amenities: ["WiFi","Breakfast"],              rating: 8.1, reviews: 2100, price_per_night: 95 },
];

export const DEMO_ACTIVITIES: ActivityOption[] = [
  { id: "a1", name: "Sushi tasting at Tsukiji", category: "Food",       description: "Six-course omakase from third-generation chef", duration: "2h",    best_time: "Lunch",   location: "Tsukiji",      price: 120 },
  { id: "a2", name: "Senso-ji Temple sunrise",  category: "Culture",    description: "Quiet visit before the crowds, with local guide", duration: "1.5h", best_time: "Dawn",    location: "Asakusa",      price: 35 },
  { id: "a3", name: "TeamLab Planets",          category: "Art",        description: "Immersive digital art experience",                duration: "2h",    best_time: "Evening", location: "Toyosu",       price: 38 },
  { id: "a4", name: "Shinjuku Gyoen walk",      category: "Nature",     description: "Stroll through traditional Japanese gardens",     duration: "1h",    best_time: "Morning", location: "Shinjuku",     price: 0 },
  { id: "a5", name: "Robot izakaya night",      category: "Nightlife",  description: "Local-favourite alley bar crawl in Golden Gai",   duration: "3h",    best_time: "Night",   location: "Kabukicho",    price: 80 },
];

export const DEMO_ITINERARY: Itinerary = {
  destination: "Tokyo",
  start_date: "2025-06-01",
  end_date: "2025-06-10",
  total_cost: 3817,
  budget: 4000,
  flight_summary: "Qatar Airways · LHR → HND",
  hotel_summary: "Granbell Shibuya · Shibuya",
  experiences_count: 3,
  first_experience: "Sushi tasting at Tsukiji",
  tips: [
    "Buy a Suica card at Narita airport for seamless transit",
    "Most temples open at 06:00 — ideal for crowd-free photos",
    "Convenience store breakfasts are excellent and cheap",
    "Tipping is not customary anywhere in Japan",
  ],
  days: [
    {
      day: 1, date: "Jun 1", title: "Arrival & Shinjuku lights", weather: "22°C Sunny", weather_icon: "sun",
      activities: [
        { time: "14:00", name: "Land at Haneda Airport",        category: "transport", location: "HND",      notes: "Customs takes ~30m", price: 0 },
        { time: "16:30", name: "Check-in at Granbell Shibuya",  category: "leisure",   location: "Shibuya",   price: 0 },
        { time: "19:00", name: "Ramen at Ichiran",              category: "food",      location: "Shibuya",   notes: "Order via vending machine", price: 18 },
        { time: "21:00", name: "Shibuya Sky observatory",       category: "culture",   location: "Shibuya",   price: 24 },
      ],
    },
    {
      day: 2, date: "Jun 2", title: "Old Tokyo & temples", weather: "24°C Clear", weather_icon: "sun",
      activities: [
        { time: "06:30", name: "Senso-ji sunrise visit",        category: "culture",   location: "Asakusa",   notes: "With local guide", price: 35 },
        { time: "09:30", name: "Breakfast at Kappabashi",       category: "food",      location: "Asakusa",   price: 14 },
        { time: "12:00", name: "Sushi tasting at Tsukiji",      category: "food",      location: "Tsukiji",   notes: "Six-course omakase", price: 120 },
        { time: "16:00", name: "Hama-rikyu Gardens",            category: "nature",    location: "Chuo",      price: 3 },
        { time: "20:00", name: "Robot izakaya night",           category: "leisure",   location: "Kabukicho", price: 80 },
      ],
    },
    {
      day: 3, date: "Jun 3", title: "Art & immersive Tokyo", weather: "21°C Cloudy", weather_icon: "cloud",
      activities: [
        { time: "10:00", name: "TeamLab Planets",               category: "culture",   location: "Toyosu",    price: 38 },
        { time: "13:00", name: "Lunch in Toyosu market",        category: "food",      location: "Toyosu",    price: 22 },
        { time: "15:30", name: "Shinjuku Gyoen walk",           category: "nature",    location: "Shinjuku",  price: 0 },
        { time: "19:30", name: "Yakitori in Omoide Yokocho",    category: "food",      location: "Shinjuku",  price: 30 },
      ],
    },
  ],
};

export const DEMO_HISTORY: TripHistoryItem[] = [
  { id: "t1", destination: "Kyoto, Japan",      start_date: "2024-04-12", end_date: "2024-04-19", total_cost: 2840, travel_style: "comfort" },
  { id: "t2", destination: "Lisbon, Portugal",  start_date: "2024-02-03", end_date: "2024-02-09", total_cost: 1620, travel_style: "budget"  },
  { id: "t3", destination: "Reykjavik, Iceland",start_date: "2023-11-20", end_date: "2023-11-26", total_cost: 4150, travel_style: "luxury"  },
  { id: "t4", destination: "Marrakech, Morocco",start_date: "2023-09-08", end_date: "2023-09-14", total_cost: 1890, travel_style: "comfort" },
  { id: "t5", destination: "Patagonia, Chile",  start_date: "2023-03-02", end_date: "2023-03-15", total_cost: 5200, travel_style: "luxury"  },
];
