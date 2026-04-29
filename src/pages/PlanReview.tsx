import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, Check, Compass, Plane, Star } from "lucide-react";
import { useTravelmate } from "@/lib/store";
import { DEMO_ITINERARY } from "@/lib/demoData";
import { toast } from "sonner";

export default function PlanReview() {
  const navigate = useNavigate();
  const reviewData = useTravelmate((s) => s.reviewData);
  const tripInput = useTravelmate((s) => s.tripInput);
  const setItinerary = useTravelmate((s) => s.setItinerary);
  const setPhase = useTravelmate((s) => s.setPhase);
  const addHistory = useTravelmate((s) => s.addHistory);

  const [flightId, setFlightId] = useState<string>(reviewData?.flights[1]?.id ?? "");
  const [hotelId,  setHotelId]  = useState<string>(reviewData?.hotels[1]?.id ?? "");
  const [actIds,   setActIds]   = useState<string[]>(reviewData?.activities.slice(0,3).map((a) => a.id) ?? []);

  const nights = useMemo(() => {
    if (!tripInput) return 7;
    return Math.max(1, Math.round((+new Date(tripInput.end_date) - +new Date(tripInput.start_date)) / 86400000));
  }, [tripInput]);

  const flight = reviewData?.flights.find((f) => f.id === flightId);
  const hotel  = reviewData?.hotels.find((h) => h.id === hotelId);
  const acts   = reviewData?.activities.filter((a) => actIds.includes(a.id)) ?? [];
  const travelers = tripInput?.travelers ?? 2;

  const flightCost   = (flight?.price ?? 0) * travelers;
  const hotelCost    = (hotel?.price_per_night ?? 0) * nights;
  const activityCost = acts.reduce((s, a) => s + a.price, 0) * travelers;
  const foodEst      = nights * 60 * travelers;
  const transportEst = nights * 25;
  const total        = flightCost + hotelCost + activityCost + foodEst + transportEst;
  const budget       = reviewData?.budget.total ?? 4000;
  const overBudget   = total > budget;

  if (!reviewData) {
    return (
      <div className="container-luxe py-20 text-center">
        <p className="text-muted-foreground">No review data. <button className="text-gold underline" onClick={() => navigate("/plan")}>Plan a trip</button></p>
      </div>
    );
  }

  const approve = () => {
    if (!flight || !hotel) { toast.error("Pick a flight and hotel"); return; }
    setPhase("building");
    const itinerary = { ...DEMO_ITINERARY,
      destination: tripInput?.destination?.split(",")[0] ?? DEMO_ITINERARY.destination,
      total_cost: total,
      budget,
      flight_summary: `${flight.airline} · ${tripInput?.origin?.slice(0,3).toUpperCase()} → ${tripInput?.destination?.slice(0,3).toUpperCase()}`,
      hotel_summary: `${hotel.name} · ${hotel.location}`,
      experiences_count: acts.length,
      first_experience: acts[0]?.name ?? DEMO_ITINERARY.first_experience,
    };
    setItinerary(itinerary);
    addHistory({
      id: `t${Date.now()}`,
      destination: tripInput?.destination ?? "Tokyo",
      start_date: tripInput?.start_date ?? "",
      end_date: tripInput?.end_date ?? "",
      total_cost: total,
      travel_style: tripInput?.travel_style ?? "comfort",
    });
    toast.success("Itinerary built");
    setTimeout(() => { setPhase("result"); navigate("/plan/itinerary"); }, 600);
  };

  return (
    <div className="container-luxe py-10 stagger-fade">
      <div className="mb-8">
        <span className="chip-gold">Human review checkpoint · Module 3</span>
        <h1 className="font-display text-4xl md:text-6xl mt-3">Your options are <span className="italic">ready.</span></h1>
        <p className="text-muted-foreground mt-3">Select your preferred flight, hotel and activities. Then approve to build your itinerary.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <Section icon={Plane} title="Flight">
            {reviewData.flights.map((f) => {
              const sel = flightId === f.id;
              return (
                <button key={f.id} onClick={() => setFlightId(f.id)}
                  className={`card-luxury w-full text-left p-5 ${sel ? "border-gold/60 bg-gold/5 gold-glow" : ""}`}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{f.airline}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">{f.flight_number}</span>
                        {f.stops === 0 && <span className="font-mono text-[10px] text-success border border-success/40 px-1.5 py-0.5 rounded">Direct</span>}
                      </div>
                      <div className="mt-3 flex items-center gap-3 text-sm">
                        <span className="font-display text-2xl">{f.depart_time}</span>
                        <div className="flex-1 h-px bg-gradient-to-r from-gold/40 via-gold/20 to-gold/40 relative">
                          <Plane className="absolute right-0 -top-2 h-3 w-3 text-gold" />
                        </div>
                        <span className="font-display text-2xl">{f.arrive_time}</span>
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground mt-2">
                        {f.duration} · {f.stops === 0 ? "Non-stop" : `${f.stops} stop`} · {f.cabin}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-3xl gold-text">${f.price}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">per person</div>
                    </div>
                  </div>
                  {sel && <div className="mt-4 pt-4 border-t border-gold/20 text-xs text-gold inline-flex items-center gap-1"><Check className="h-3 w-3" /> Selected</div>}
                </button>
              );
            })}
          </Section>

          <Section icon={Building2} title="Hotel">
            {reviewData.hotels.map((h) => {
              const sel = hotelId === h.id;
              return (
                <button key={h.id} onClick={() => setHotelId(h.id)}
                  className={`card-luxury w-full text-left p-5 ${sel ? "border-gold/60 bg-gold/5 gold-glow" : ""}`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{h.name}</span>
                        <div className="flex">
                          {Array.from({ length: h.stars }).map((_, i) => <Star key={i} className="h-3 w-3 fill-gold text-gold" />)}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{h.location}</div>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {h.amenities.map((a) => <span key={a} className="chip">{a}</span>)}
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground mt-3">
                        <span className="text-gold">{h.rating}/10</span> · {h.reviews.toLocaleString()} reviews
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-3xl gold-text">${h.price_per_night}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">per night</div>
                    </div>
                  </div>
                  {sel && <div className="mt-4 pt-4 border-t border-gold/20 text-xs text-gold inline-flex items-center gap-1"><Check className="h-3 w-3" /> Selected</div>}
                </button>
              );
            })}
          </Section>

          <Section icon={Compass} title="Experiences" right={<span className="font-mono text-[10px] text-gold">{actIds.length} selected</span>}>
            {reviewData.activities.map((a) => {
              const sel = actIds.includes(a.id);
              return (
                <button key={a.id}
                  onClick={() => setActIds((arr) => sel ? arr.filter((x) => x !== a.id) : [...arr, a.id])}
                  className={`card-luxury w-full text-left p-5 ${sel ? "border-gold/60 bg-gold/5" : ""}`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">{a.category}</div>
                      <div className="font-medium">{a.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{a.description}</div>
                      <div className="font-mono text-[10px] text-muted-foreground mt-2">
                        {a.duration} · {a.best_time} · {a.location}
                      </div>
                    </div>
                    <div className="text-right">
                      {a.price === 0
                        ? <span className="font-mono text-[10px] text-success border border-success/40 px-2 py-1 rounded">Free</span>
                        : <div className="font-display text-2xl gold-text">${a.price}</div>}
                      <div className="mt-3">
                        <span className={`inline-flex h-5 w-5 items-center justify-center rounded border ${sel ? "bg-gold border-gold" : "border-gold/40"}`}>
                          {sel && <Check className="h-3 w-3 text-ink" />}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </Section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 self-start space-y-4">
          <div className="card-luxury p-6">
            <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-4">Budget summary</div>
            <div className="space-y-2 text-sm">
              <Row k="Flights"    v={`$${flightCost}`} />
              <Row k="Hotel"      v={`$${hotelCost} · ${nights}n`} />
              <Row k="Activities" v={`$${activityCost}`} />
              <Row k="Food est."  v={`$${foodEst}`} />
              <Row k="Transport"  v={`$${transportEst}`} />
            </div>
            <div className="h-px bg-border my-4" />
            <div className="flex justify-between items-end">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Total</div>
                <div className="font-display text-3xl gold-text">${total.toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Budget</div>
                <div className="font-display text-xl">${budget.toLocaleString()}</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="h-1.5 rounded-full bg-ink-soft overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${overBudget ? "bg-destructive" : "bg-gradient-to-r from-gold-deep to-gold-bright"}`}
                  style={{ width: `${Math.min(100, (total / budget) * 100)}%` }}
                />
              </div>
              <div className={`font-mono text-[10px] mt-2 ${overBudget ? "text-destructive" : "text-success"}`}>
                {overBudget ? "Over budget" : "Within budget"}
              </div>
            </div>
          </div>

          <div className="card-luxury p-6">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Selection</div>
            <div className="space-y-2 text-sm">
              <div className="text-foreground/80">{flight?.airline ?? "—"}</div>
              <div className="text-foreground/80">{hotel?.name ?? "—"}</div>
              <div className="text-foreground/80">{acts.length} experiences</div>
            </div>
          </div>

          <button onClick={approve} className="btn-gold w-full py-4 text-base">
            <Check className="h-4 w-4" /> Approve & Build <ArrowRight className="h-4 w-4" />
          </button>
        </aside>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, right, children }: { icon: typeof Plane; title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-gold" />
          <h2 className="font-display text-2xl">{title}</h2>
        </div>
        {right}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{k}</span>
      <span>{v}</span>
    </div>
  );
}
