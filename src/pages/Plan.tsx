import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Backpack, Calendar, Diamond, MapPin, Minus, Plus, Sparkles, Star,
} from "lucide-react";
import { useTravelmate } from "@/lib/store";
import type { TravelStyle, TripInput, TravelQueryRequest, BudgetLevel, TripType } from "@/lib/types";
import { toast } from "sonner";
import { travelApi } from "@/lib/api";

const SUGGESTIONS = ["Tokyo, Japan", "Bali, Indonesia", "Paris, France", "Dubai, UAE", "New York, USA", "Barcelona, Spain"];
const INTERESTS = [
  "Fine dining", "Ancient temples", "Art museums", "Night markets", "Hiking trails", "Beach & ocean",
  "Architecture", "Street food", "Shopping", "Live music", "Wellness & spas", "Photography",
];

const STYLES: { id: TravelStyle; name: string; icon: typeof Backpack; desc: string }[] = [
  { id: "budget",  name: "Budget",  icon: Backpack, desc: "Smart savings, hostels & local food" },
  { id: "comfort", name: "Comfort", icon: Star,     desc: "Quality 4★ stays & curated experiences" },
  { id: "luxury",  name: "Luxury",  icon: Diamond,  desc: "5★ stays, private guides, fine dining" },
];

export default function Plan() {
  const navigate = useNavigate();
  const setTripInput = useTravelmate((s) => s.setTripInput);
  const setPhase = useTravelmate((s) => s.setPhase);
  const setTravelPlan = useTravelmate((s) => s.setTravelPlan);

  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [budget, setBudget] = useState(4000);
  const [style, setStyle] = useState<TravelStyle>("comfort");
  const [interests, setInterests] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const nights = start && end ? Math.max(0, Math.round((+new Date(end) - +new Date(start)) / 86400000)) : 0;

  const next = () => {
    if (step === 1 && (!destination || !origin)) { toast.error("Add a destination and origin"); return; }
    if (step === 2 && (!start || !end || nights <= 0)) { toast.error("Pick valid travel dates"); return; }
    setStep((s) => Math.min(4, s + 1));
  };
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const launch = async () => {
    if (interests.length === 0) { toast.error("Pick at least one interest"); return; }
    
    setIsLoading(true);
    try {
      const input: TripInput = {
        destination, origin,
        start_date: start, end_date: end,
        budget, currency: "USD",
        travelers, interests,
        travel_style: style,
        user_id: "demo-user",
      };
      setTripInput(input);

      // Convert TripInput to TravelQueryRequest format expected by backend
      const budgetLevelMap: Record<TravelStyle, BudgetLevel> = {
        "budget": "budget",
        "comfort": "moderate",
        "luxury": "luxury"
      };

      const tripTypeMap: Record<string, TripType> = {
        "Fine dining": "leisure",
        "Ancient temples": "leisure",
        "Art museums": "leisure",
        "Night markets": "leisure",
        "Hiking trails": "adventure",
        "Beach & ocean": "leisure",
        "Architecture": "leisure",
        "Street food": "leisure",
        "Shopping": "leisure",
        "Live music": "leisure",
        "Wellness & spas": "leisure",
        "Photography": "leisure",
      };

      let tripType: TripType = "leisure";
      if (interests.includes("Hiking trails")) tripType = "adventure";
      if (interests.includes("Wellness & spas")) tripType = "leisure";

      const queryRequest: TravelQueryRequest = {
        origin,
        destination,
        departure_date: start,
        return_date: end,
        travelers,
        budget_usd: budget,
        budget_level: budgetLevelMap[style],
        trip_type: tripType,
        extra_notes: interests.join(", ")
      };

      // Call backend API
      toast.loading("Generating your travel plan...", { duration: Infinity });
      const response = await travelApi.generateTravelPlan(queryRequest);
      
      // Store the response
      setTravelPlan(response);
      toast.dismiss();
      toast.success("Travel plan generated! 🎉");
      
      setPhase("searching");
      navigate("/plan/searching");
    } catch (error) {
      console.error("Error generating travel plan:", error);
      toast.dismiss();
      toast.error("Failed to generate travel plan. Make sure the backend is running on http://localhost:8000");
      setIsLoading(false);
    }
  };

  return (
    <div className="container-luxe py-10 md:py-14 max-w-4xl">
      {/* progress */}
      <div className="flex items-center gap-3 mb-12">
        {[1,2,3,4].map((i) => (
          <div key={i} className="flex-1 h-1 rounded-full bg-ink-soft overflow-hidden">
            <div className={`h-full transition-all duration-500 ${i <= step ? "bg-gradient-to-r from-gold-deep to-gold-bright" : ""}`}
                 style={{ width: i <= step ? "100%" : "0%" }} />
          </div>
        ))}
        <span className="font-mono text-xs text-gold ml-2">{step}/4</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {step === 1 && (
            <div>
              <h1 className="font-display text-4xl md:text-6xl mb-3">Where are you going?</h1>
              <p className="text-muted-foreground mb-10">Tell the agents your dream destination.</p>

              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Destination">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
                    <input className="ti pl-9" placeholder="Tokyo, Japan" value={destination} onChange={(e) => setDestination(e.target.value)} />
                  </div>
                </Field>
                <Field label="Origin">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input className="ti pl-9" placeholder="London, UK" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                  </div>
                </Field>
              </div>

              <Field label="Travelers" className="mt-6">
                <div className="inline-flex items-center gap-3 bg-ink-soft border border-gold/20 rounded-md px-2 py-1.5">
                  <button onClick={() => setTravelers((t) => Math.max(1, t - 1))} className="h-7 w-7 rounded-md hover:bg-gold/10 flex items-center justify-center"><Minus className="h-3 w-3" /></button>
                  <span className="font-display text-2xl w-8 text-center">{travelers}</span>
                  <button onClick={() => setTravelers((t) => Math.min(10, t + 1))} className="h-7 w-7 rounded-md hover:bg-gold/10 flex items-center justify-center"><Plus className="h-3 w-3" /></button>
                </div>
              </Field>

              <div className="mt-10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Suggestions</div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => setDestination(s)} className="chip hover:border-gold/50 hover:text-gold transition-colors cursor-pointer">{s}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="font-display text-4xl md:text-6xl mb-3">When do you travel?</h1>
              <p className="text-muted-foreground mb-10">Pick your travel window.</p>

              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Departure">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
                    <input type="date" className="ti pl-9" value={start} onChange={(e) => setStart(e.target.value)} />
                  </div>
                </Field>
                <Field label="Return">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
                    <input type="date" className="ti pl-9" value={end} onChange={(e) => setEnd(e.target.value)} />
                  </div>
                </Field>
              </div>

              {nights > 0 && (
                <div className="mt-8 card-luxury p-6 inline-block">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Trip length</div>
                  <div className="font-display text-5xl gold-text mt-1">{nights} <span className="text-3xl text-foreground/60 italic">nights</span></div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="font-display text-4xl md:text-6xl mb-3">What's your budget?</h1>
              <p className="text-muted-foreground mb-10">The agents optimise every dollar.</p>

              <div className="card-luxury p-8 text-center">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Total budget</div>
                <div className="font-display text-7xl md:text-8xl gold-text">${budget.toLocaleString()}</div>
                <input
                  type="range" min={500} max={25000} step={100}
                  value={budget} onChange={(e) => setBudget(parseInt(e.target.value))}
                  className="w-full mt-8 accent-[hsl(var(--gold))]"
                />
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground mt-2">
                  <span>$500</span><span>$25,000</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-8">
                {STYLES.map((s) => (
                  <button
                    key={s.id} onClick={() => setStyle(s.id)}
                    className={`card-luxury p-6 text-left transition-all ${style === s.id ? "border-gold/60 bg-gold/5 gold-glow" : ""}`}
                  >
                    <s.icon className={`h-5 w-5 mb-4 ${style === s.id ? "text-gold" : "text-foreground/60"}`} />
                    <div className="font-display text-2xl">{s.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h1 className="font-display text-4xl md:text-6xl mb-3">What do you love?</h1>
              <p className="text-muted-foreground mb-10">Pick interests so we tailor experiences.</p>

              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => {
                  const active = interests.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => setInterests((arr) => active ? arr.filter((x) => x !== i) : [...arr, i])}
                      className={`px-4 py-2 rounded-full text-sm border transition-all ${active ? "border-gold bg-gold/10 text-gold" : "border-gold/15 text-foreground/70 hover:border-gold/40"}`}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>

              <div className="card-luxury p-6 mt-10">
                <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-3">Trip summary</div>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <Row k="Route"     v={`${origin} → ${destination}`} />
                  <Row k="Dates"     v={`${start || "—"} to ${end || "—"} (${nights}n)`} />
                  <Row k="Travelers" v={`${travelers}`} />
                  <Row k="Budget"    v={`$${budget.toLocaleString()} ${style}`} />
                  <Row k="Interests" v={interests.join(", ") || "—"} />
                </div>
              </div>

              <button onClick={launch} disabled={isLoading} className="btn-gold w-full mt-8 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed">
                <Sparkles className="h-4 w-4" /> {isLoading ? "Generating Plan..." : "Launch 8 Agents"} {!isLoading && <ArrowRight className="h-4 w-4" />}
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {step < 4 && (
        <div className="flex items-center justify-between mt-10">
          <button onClick={prev} disabled={step === 1} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold disabled:opacity-30">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <button onClick={next} className="btn-gold">
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">{label}</div>
      {children}
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2 last:border-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</span>
      <span className="text-foreground text-right">{v}</span>
    </div>
  );
}
