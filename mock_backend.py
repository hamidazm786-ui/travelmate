"""
Mock TravelMate Backend - Simplified for demonstration
This server provides all the necessary API endpoints with mock data
"""

from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import random

app = FastAPI(
    title="TravelMate AI Backend (Mock)",
    description="AI-powered travel planning API - Mock Edition",
    version="1.0.0",
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Schemas ────────────────────────────────────────────────────────────

class TravelQueryRequest(BaseModel):
    origin: str
    destination: str
    departure_date: str
    return_date: str
    travelers: int
    budget_usd: float
    budget_level: str = "moderate"
    trip_type: str = "leisure"
    extra_notes: Optional[str] = None

class FlightResult(BaseModel):
    airline: str
    route: str
    estimated_price_usd: float
    duration: Optional[str] = None
    notes: Optional[str] = None

class HotelResult(BaseModel):
    name: str
    location: str
    price_per_night_usd: float
    rating: Optional[float] = None
    amenities: List[str] = Field(default_factory=list)
    notes: Optional[str] = None

class ActivityResult(BaseModel):
    name: str
    category: str
    estimated_cost_usd: float
    duration: Optional[str] = None
    description: Optional[str] = None

class DayPlan(BaseModel):
    day: int
    date: str
    morning: str
    afternoon: str
    evening: str
    estimated_daily_cost_usd: float

class TravelPlanResponse(BaseModel):
    destination: str
    origin: str
    duration_days: int
    travelers: int
    total_estimated_cost_usd: float
    budget_usd: float
    budget_level: str
    trip_type: str
    summary: str
    highlights: List[str]
    flights: List[FlightResult]
    hotels: List[HotelResult]
    activities: List[ActivityResult]
    day_by_day: List[DayPlan]
    tips: List[str]
    llm_used: str
    search_sources: List[str] = Field(default_factory=list)

class ChatResponse(BaseModel):
    reply: str
    sources: List[str] = Field(default_factory=list)
    llm_used: str = "mock"
    session_id: Optional[str] = None

class FileAnalysisResponse(BaseModel):
    filename: str
    file_type: str
    extracted_text: str
    travel_insights: str
    detected_destinations: List[str] = Field(default_factory=list)
    detected_dates: List[str] = Field(default_factory=list)
    llm_used: str

# ─── Mock Data Generators ───────────────────────────────────────────────

def generate_flights(origin: str, destination: str, travelers: int, budget_level: str) -> List[FlightResult]:
    # Different airlines based on destination
    airlines_by_destination = {
        "tokyo": ["ANA", "JAL", "Emirates", "Qatar Airways", "Cathay Pacific"],
        "dubai": ["Emirates", "FlyDubai", "Qatar Airways", "Etihad", "Singapore Airlines"],
        "paris": ["Air France", "Lufthansa", "British Airways", "KLM", "Turkish Airlines"],
        "bali": ["Garuda Indonesia", "Singapore Airlines", "AirAsia", "Cathay Pacific", "Malaysia Airlines"],
        "new york": ["United", "American Airlines", "Delta", "JetBlue", "Virgin Atlantic"],
        "barcelona": ["Iberia", "Vueling", "Ryanair", "Lufthansa", "Air France"],
    }
    
    destination_lower = destination.lower()
    airlines = None
    for key, value in airlines_by_destination.items():
        if key in destination_lower:
            airlines = value
            break
    
    if not airlines:
        airlines = airlines_by_destination["paris"]
    
    base_price = {"budget": 250, "moderate": 400, "luxury": 800}[budget_level]
    durations = {
        "tokyo": "12-15 hours",
        "dubai": "8-10 hours",
        "paris": "7-9 hours",
        "bali": "16-18 hours",
        "new york": "8-10 hours",
        "barcelona": "10-13 hours",
    }
    
    duration = None
    for key, value in durations.items():
        if key in destination_lower:
            duration = value
            break
    
    if not duration:
        duration = "10-12 hours"
    
    return [
        FlightResult(
            airline=random.choice(airlines),
            route=f"{origin} → {destination}",
            estimated_price_usd=base_price + random.randint(-100, 300),
            duration=duration,
            notes="Direct flight with meals included" if budget_level in ["comfort", "luxury"] else "Connecting flight"
        ) for _ in range(2)
    ]

def generate_hotels(destination: str, budget_level: str) -> List[HotelResult]:
    # Destination-specific hotel suggestions
    destination_lower = destination.lower()
    
    hotel_options = {
        "tokyo": {
            "luxury": ["Mandarin Oriental Tokyo", "Peninsula Tokyo", "Park Hyatt Tokyo"],
            "moderate": ["Hotel Gracery Shinjuku", "Mitsui Garden Hotel Shibuya", "Richmond Hotel Premier Asakasa"],
            "budget": ["APA Hotel Shinjuku", "Tokyu Stay Shinjuku", "Tune Tokyo Shinjuku"]
        },
        "dubai": {
            "luxury": ["Burj Al Arab", "Atlantis The Royal", "Emirates Palace"],
            "moderate": ["JW Marriott Dubai", "Hilton Dubai Palm Jumeirah", "Novotel Dubai Al Manara"],
            "budget": ["Al Farwaniya Hotel", "Rove Downtown Dubai", "Premier Inn Dubai Al Barsha"]
        },
        "paris": {
            "luxury": ["Le Bristol Paris", "Ritz Paris", "Peninsula Paris"],
            "moderate": ["Hotel Plaza Athénée", "Le Marais Boutique Hotel", "Mama Shelter Paris"],
            "budget": ["Eiffel Tower Hotel", "Timhotel Marais", "Hotel des Invalides"]
        },
        "bali": {
            "luxury": ["Four Seasons Resort Bali", "Aman Villas Bali", "Banyan Tree Ungasan"],
            "moderate": ["Grand Hyatt Bali", "Hilton Bali Resort", "InterContinental Bali Resort"],
            "budget": ["Ibis Styles Bali Kuta", "RedDoorz @ Legian", "Bali Mandira Beach Resort"]
        },
        "new york": {
            "luxury": ["Plaza Hotel", "Waldorf Astoria", "The St. Regis"],
            "moderate": ["Midtown Manhattan Hotel", "Grand Hotel New York", "Park Central Hotel"],
            "budget": ["Pod Hotel", "Jane Hotel", "Gem Hotel Murray Hill"]
        },
        "barcelona": {
            "luxury": ["Mandarin Oriental Barcelona", "Ohla Barcelona", "Hotel Arts Barcelona"],
            "moderate": ["Pulitzer Barcelona", "Boutique Hotel Barcelona", "Condes Barcelona"],
            "budget": ["Hotel Ibis Barcelona", "Sol Barcelona", "Chic & Basic Barcelona"]
        }
    }
    
    # Find matching destination (case-insensitive, partial match)
    matched_hotels = None
    for key, value in hotel_options.items():
        if key in destination_lower:
            matched_hotels = value
            break
    
    if not matched_hotels:
        matched_hotels = hotel_options.get("paris", hotel_options["paris"])
    
    budget_key = "luxury" if budget_level == "luxury" else "budget" if budget_level == "budget" else "moderate"
    selected_hotel_names = matched_hotels.get(budget_key, matched_hotels["moderate"])
    
    prices = {"luxury": (250, 350), "moderate": (80, 120), "budget": (30, 60)}
    price_range = prices.get(budget_level, prices["moderate"])
    
    return [
        HotelResult(
            name=name,
            location=destination,
            price_per_night_usd=random.randint(price_range[0], price_range[1]),
            rating=4.0 + random.randint(1, 10) * 0.1,
            amenities=["WiFi", "Breakfast", "Gym", "Air Conditioning", "Pool" if budget_level == "luxury" else "Desk"],
            notes="Highly recommended by travelers"
        ) for name in selected_hotel_names
    ]

def generate_activities(destination: str) -> List[ActivityResult]:
    destination_lower = destination.lower()
    
    activities_db = {
        "tokyo": [
            {"name": "Senso-ji Temple & Asakusa Exploration", "category": "culture", "cost": 15},
            {"name": "Shibuya Crossing & Shopping", "category": "leisure", "cost": 25},
            {"name": "Meiji Shrine Nature Walk", "category": "nature", "cost": 0},
            {"name": "Tsukiji Outer Market Sushi Lunch", "category": "food", "cost": 30},
            {"name": "Tokyo Skytree Observation Deck", "category": "culture", "cost": 20},
        ],
        "dubai": [
            {"name": "Burj Khalifa Observation Deck", "category": "leisure", "cost": 40},
            {"name": "Dubai Desert Safari at Sunset", "category": "nature", "cost": 50},
            {"name": "Gold Souk & Traditional Markets", "category": "culture", "cost": 20},
            {"name": "Beach Day at Jumeirah Beach", "category": "leisure", "cost": 0},
            {"name": "Emirati Cuisine Food Tour", "category": "food", "cost": 35},
        ],
        "paris": [
            {"name": "Eiffel Tower & Trocadéro", "category": "culture", "cost": 25},
            {"name": "Louvre Museum Art Experience", "category": "culture", "cost": 18},
            {"name": "Montmartre Walking Tour", "category": "culture", "cost": 20},
            {"name": "Seine River Boat Cruise", "category": "leisure", "cost": 15},
            {"name": "French Cuisine Cooking Class", "category": "food", "cost": 60},
        ],
        "bali": [
            {"name": "Ubud Temple & Rice Terraces", "category": "culture", "cost": 20},
            {"name": "Mount Batur Sunrise Trek", "category": "nature", "cost": 40},
            {"name": "Balinese Spa & Massage", "category": "leisure", "cost": 25},
            {"name": "Kuta Beach Sunset", "category": "nature", "cost": 0},
            {"name": "Balinese Cooking Class", "category": "food", "cost": 30},
        ],
        "new york": [
            {"name": "Statue of Liberty & Ellis Island", "category": "culture", "cost": 35},
            {"name": "Central Park Walking Tour", "category": "nature", "cost": 15},
            {"name": "Times Square & Broadway", "category": "leisure", "cost": 45},
            {"name": "High Line Park Stroll", "category": "nature", "cost": 0},
            {"name": "NYC Street Food Tour", "category": "food", "cost": 40},
        ],
        "barcelona": [
            {"name": "Sagrada Familia & Gaudí Architecture", "category": "culture", "cost": 25},
            {"name": "Park Güell Sunset Visit", "category": "nature", "cost": 20},
            {"name": "Gothic Quarter Medieval Stroll", "category": "culture", "cost": 15},
            {"name": "Montjuïc Castle & City Views", "category": "leisure", "cost": 18},
            {"name": "Tapas & Wine Tasting", "category": "food", "cost": 35},
        ]
    }
    
    # Find matching destination
    selected_activities = None
    for key, value in activities_db.items():
        if key in destination_lower:
            selected_activities = value
            break
    
    if not selected_activities:
        selected_activities = activities_db.get("paris", activities_db["paris"])
    
    selected = random.sample(selected_activities, min(3, len(selected_activities)))
    return [
        ActivityResult(
            name=a["name"],
            category=a["category"],
            estimated_cost_usd=a["cost"],
            duration="3-4 hours",
            description=f"Experience the best {a['category']} attractions in {destination}"
        ) for a in selected
    ]

def generate_day_plans(destination: str, num_days: int) -> List[DayPlan]:
    destination_lower = destination.lower()
    
    day_templates = {
        "tokyo": {
            "mornings": ["Breakfast at local café near Shibuya", "Visit sunrise viewpoint at Meiji Shrine", "Explore Shinjuku neighborhood early"],
            "afternoons": ["Lunch at Tsukiji market", "Visit Senso-ji Temple", "Shopping in Harajuku", "Explore Akihabara"],
            "evenings": ["Dinner in Roppongi", "Night stroll across Shibuya Crossing", "Karaoke in Shinjuku", "Sunset from Tokyo Skytree"]
        },
        "dubai": {
            "mornings": ["Breakfast at beachfront café", "Visit Gold Souk early", "Desert morning safari"],
            "afternoons": ["Lunch at Palm Jumeirah", "Shopping at Dubai Mall", "Beach time at Jumeirah", "Explore Old Dubai"],
            "evenings": ["Dinner at Emirati restaurant", "Desert sunset safari", "Fountain show at Burj Lake", "Beach club dinner"]
        },
        "paris": {
            "mornings": ["Breakfast at café in Marais", "Louvre museum opening", "Montmartre sunrise"],
            "afternoons": ["Lunch at bistro", "Eiffel Tower visit", "Seine riverboat cruise", "Museum exploration"],
            "evenings": ["Dinner in Latin Quarter", "Sunset from Sacré-Cœur", "Concert at Palais Garnier", "Rooftop bar with city views"]
        },
        "bali": {
            "mornings": ["Breakfast overlooking rice fields", "Mount Batur sunrise trek", "Yoga session"],
            "afternoons": ["Lunch at beachfront restaurant", "Temple visit", "Market exploration", "Spa treatment"],
            "evenings": ["Dinner at beach club", "Traditional Balinese dance show", "Sunset beach walk", "Meditation session"]
        },
        "new york": {
            "mornings": ["Breakfast at NYC deli", "Central Park morning walk", "Times Square sunrise"],
            "afternoons": ["Lunch at iconic pizzeria", "Museum visit", "Empire State Building", "Brooklyn Bridge walk"],
            "evenings": ["Dinner in Manhattan", "Broadway show", "Rooftop bar", "Night stroll through neighborhoods"]
        },
        "barcelona": {
            "mornings": ["Breakfast at local café", "Park Güell sunrise visit", "Gothic Quarter exploration"],
            "afternoons": ["Lunch at tapas bar", "Sagrada Familia tour", "Beach time", "Museum visit"],
            "evenings": ["Dinner at seaside restaurant", "Magic Fountain show", "Las Ramblas stroll", "Sunset from Montjuïc"]
        }
    }
    
    # Find matching destination template
    template = None
    for key, value in day_templates.items():
        if key in destination_lower:
            template = value
            break
    
    if not template:
        template = day_templates["paris"]
    
    plans = []
    for day in range(1, num_days + 1):
        plans.append(DayPlan(
            day=day,
            date=f"Day {day}",
            morning=random.choice(template["mornings"]),
            afternoon=random.choice(template["afternoons"]),
            evening=random.choice(template["evenings"]),
            estimated_daily_cost_usd=random.randint(100, 250)
        ))
    return plans

# ─── API Endpoints ──────────────────────────────────────────────────────

@app.get("/")
async def root():
    return {"message": "TravelMate Backend Mock is running! Go to /docs for API documentation"}

@app.get("/api/v1/health")
async def health():
    return {"status": "healthy", "version": "1.0.0", "services": {"travel_planner": "ok", "chat": "ok"}}

@app.post("/api/v1/travel/plan", response_model=TravelPlanResponse)
async def create_travel_plan(query: TravelQueryRequest):
    """Generate a complete travel plan"""
    try:
        # Calculate duration
        from datetime import datetime
        start = datetime.strptime(query.departure_date, "%Y-%m-%d")
        end = datetime.strptime(query.return_date, "%Y-%m-%d")
        duration_days = (end - start).days + 1
        
        # Destination-specific highlights
        destination_lower = query.destination.lower()
        highlights_db = {
            "tokyo": [
                "Explore ancient temples alongside futuristic technology",
                "Experience authentic Japanese culture and cuisine",
                "Visit the iconic Tsukiji Market and street food stalls",
                "Relax in traditional hot spring bath houses"
            ],
            "dubai": [
                "Marvel at the world's tallest building - Burj Khalifa",
                "Desert safari with Arabian hospitality",
                "Shop in world-class malls and traditional gold souks",
                "Experience luxury at its finest"
            ],
            "paris": [
                "See the iconic Eiffel Tower",
                "Explore world-class museums and art galleries",
                "Wander through charming neighborhoods",
                "Indulge in fine French cuisine"
            ],
            "bali": [
                "Discover ancient Hindu temples in lush settings",
                "Relax on pristine beaches",
                "Experience world-class spa and wellness",
                "Trek Mount Batur at sunrise"
            ],
            "new york": [
                "Experience the energy of New York City",
                "Visit iconic landmarks and Broadway shows",
                "Explore diverse neighborhoods and cuisines",
                "Shop at world-famous department stores"
            ],
            "barcelona": [
                "Marvel at Gaudí's architectural masterpieces",
                "Enjoy Mediterranean beaches and seaside dining",
                "Explore Gothic architecture in the Old Quarter",
                "Experience world-class food and wine"
            ]
        }
        
        highlights = highlights_db.get(destination_lower, [
            f"Experience authentic {query.destination} culture",
            "Explore local cuisine and markets",
            "Visit iconic landmarks and attractions",
            "Meet local guides and communities"
        ])
        if destination_lower not in highlights_db:
            for key in highlights_db:
                if key in destination_lower:
                    highlights = highlights_db[key]
                    break
        
        # Generate mock data
        flights = generate_flights(query.origin, query.destination, query.travelers, query.budget_level)
        hotels = generate_hotels(query.destination, query.budget_level)
        activities = generate_activities(query.destination)
        day_plans = generate_day_plans(query.destination, duration_days)
        
        # Calculate total cost
        flight_cost = flights[0].estimated_price_usd * query.travelers if flights else 0
        hotel_cost = hotels[0].price_per_night_usd * (duration_days - 1) if hotels else 0
        activities_cost = sum(a.estimated_cost_usd for a in activities) * query.travelers
        total_cost = flight_cost + hotel_cost + activities_cost
        
        return TravelPlanResponse(
            destination=query.destination,
            origin=query.origin,
            duration_days=duration_days,
            travelers=query.travelers,
            total_estimated_cost_usd=total_cost,
            budget_usd=query.budget_usd,
            budget_level=query.budget_level,
            trip_type=query.trip_type,
            summary=f"Perfect {query.trip_type} trip to {query.destination} for {query.travelers} travelers with {query.budget_level} accommodations.",
            highlights=highlights,
            flights=flights,
            hotels=hotels,
            activities=activities,
            day_by_day=day_plans,
            tips=[
                "Book flights early for better prices",
                "Try local transportation instead of taxis",
                "Interact with locals for authentic experiences",
                "Respect local customs and culture",
                "Visit attractions during off-peak hours for shorter waits"
            ],
            llm_used="mock",
            search_sources=["Mock Database"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/chat/message", response_model=ChatResponse)
async def chat_message(request: dict):
    """Send a chat message"""
    message = request.get("message", "")
    return ChatResponse(
        reply=f"Thanks for asking about {message}! I'd recommend checking out the travel plan for more detailed information.",
        sources=["Travel Database"],
        llm_used="mock"
    )

@app.delete("/api/v1/chat/session/{session_id}")
async def delete_session(session_id: str):
    """Clear a conversation session"""
    return {"message": f"Session '{session_id}' cleared."}

@app.post("/api/v1/search/all")
async def search_all(req: dict):
    """Search flights, hotels, and activities"""
    return {
        "status": "ok",
        "data": {
            "flights": [],
            "hotels": [],
            "activities": []
        }
    }

@app.get("/api/v1/search/destination")
async def destination_overview(destination: str):
    """Get destination overview"""
    return {
        "destination": destination,
        "overview": f"{destination} is a beautiful destination with rich culture, wonderful food, and amazing attractions."
    }

@app.post("/api/v1/files/analyze", response_model=FileAnalysisResponse)
async def analyze_file(file: UploadFile = File(...)):
    """Upload and analyze a travel document"""
    contents = await file.read()
    return FileAnalysisResponse(
        filename=file.filename or "document",
        file_type=file.content_type or "application/octet-stream",
        extracted_text="Sample extracted text from the uploaded file",
        travel_insights="The file contains useful travel information and suggestions",
        detected_destinations=["Tokyo", "Paris"],
        detected_dates=["2025-06-15", "2025-06-22"],
        llm_used="mock"
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
