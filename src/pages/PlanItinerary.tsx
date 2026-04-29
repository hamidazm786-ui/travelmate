import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Building2, CheckCircle2, Cloud, Compass,
  Download, MapPin, Plane, RotateCcw, Share2, Sun, UtensilsCrossed, Bus, Trees, Sparkles,
} from "lucide-react";
import { useTravelmate } from "@/lib/store";

const CAT_ICON = {
  food: UtensilsCrossed,
  culture: Sparkles,
  transport: Bus,
  leisure: Compass,
  nature: Trees,
} as const;

const CAT_COLOR = {
  food: "text-gold bg-gold/10 border-gold/30",
  culture: "text-teal-300 bg-teal-500/10 border-teal-400/30",
  transport: "text-indigo-300 bg-indigo-500/10 border-indigo-400/30",
  leisure: "text-rose-300 bg-rose-500/10 border-rose-400/30",
  nature: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
} as const;

export default function PlanItinerary() {
  const itinerary = useTravelmate((s) => s.itinerary);
  const tripInput = useTravelmate((s) => s.tripInput);
  const resetAll = useTravelmate((s) => s.resetAll);
  const navigate = useNavigate();
  const [activeDay, setActiveDay] = useState(0);

  if (!itinerary) {
    return (
      <div className="container-luxe py-20 text-center">
        <p className="text-muted-foreground">No itinerary yet. <button className="text-gold underline" onClick={() => navigate("/plan")}>Plan a trip</button></p>
      </div>
    );
  }

  const day = itinerary.days[activeDay];
  const nights = itinerary.days.length;

  return (
    <div className="container-luxe py-10 stagger-fade">
      <div className="flex items-center gap-2 mb-6">
        <span className="inline-flex items-center gap-2 chip-gold border-success/40 text-success bg-success/10">
          <CheckCircle2 className="h-3 w-3" /> All 8 agents complete
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-3">Your itinerary</div>
          <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tight leading-none">{itinerary.destination}</h1>
          <p className="font-mono text-xs text-muted-foreground mt-3">
            {nights} days · ${itinerary.total_cost.toLocaleString()} total · {itinerary.start_date} – {itinerary.end_date}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost-gold text-sm py-2 px-4"><Share2 className="h-3 w-3" /> Share</button>
          <button className="btn-ghost-gold text-sm py-2 px-4"><Download className="h-3 w-3" /> PDF</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <SummaryCard icon={Plane}    label="Flight"      value={itinerary.flight_summary} />
        <SummaryCard icon={Building2} label="Hotel"      value={itinerary.hotel_summary} />
        <SummaryCard icon={Compass}  label="Experiences" value={`${itinerary.experiences_count} · ${itinerary.first_experience}`} />
        <SummaryCard icon={Sun}      label="Budget used" value={`$${itinerary.total_cost.toLocaleString()} of $${itinerary.budget.toLocaleString()}`} />
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        {/* Day navigator */}
        <aside className="space-y-6 lg:sticky lg:top-24 self-start">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Days</div>
            <div className="space-y-1">
              {itinerary.days.map((d, i) => (
                <button key={d.day} onClick={() => setActiveDay(i)}
                  className={`w-full text-left px-4 py-3 rounded-md border transition-all ${i === activeDay ? "border-gold/60 bg-gold/5 text-gold" : "border-transparent hover:bg-ink-soft text-foreground/70"}`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-lg">Day {d.day}</span>
                    <span className="font-mono text-[10px] opacity-70">{d.activities.length} stops</span>
                  </div>
                  <div className="text-xs opacity-80 mt-0.5 truncate">{d.title}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">AI travel tips</div>
            <ul className="space-y-2">
              {itinerary.tips.map((t, i) => (
                <li key={i} className="flex gap-2 text-sm text-foreground/80">
                  <span className="text-gold flex-shrink-0">→</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Day detail */}
        <div className="card-luxury p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <button disabled={activeDay === 0} onClick={() => setActiveDay((d) => Math.max(0, d - 1))}
              className="h-9 w-9 rounded-md border border-gold/20 flex items-center justify-center hover:bg-gold/10 disabled:opacity-30">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="text-center">
              <div className="font-mono text-[10px] uppercase tracking-wider text-gold">Day {day.day} · {day.date}</div>
              <h2 className="font-display text-3xl md:text-4xl mt-1">{day.title}</h2>
              <div className="inline-flex items-center gap-2 mt-2 chip">
                <Sun className="h-3 w-3" /> {day.weather}
              </div>
            </div>
            <button disabled={activeDay === itinerary.days.length - 1} onClick={() => setActiveDay((d) => Math.min(itinerary.days.length - 1, d + 1))}
              className="h-9 w-9 rounded-md border border-gold/20 flex items-center justify-center hover:bg-gold/10 disabled:opacity-30">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative pl-10 space-y-6">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent" />
            {day.activities.map((a, i) => {
              const Icon = CAT_ICON[a.category] ?? Cloud;
              return (
                <div key={i} className="relative">
                  <div className={`absolute -left-10 top-0 h-9 w-9 rounded-md border flex items-center justify-center ${CAT_COLOR[a.category]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs text-muted-foreground">{a.time}</span>
                    {a.price > 0 && <span className="font-mono text-xs text-gold">${a.price}</span>}
                  </div>
                  <div className="font-medium mt-0.5">{a.name}</div>
                  <div className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3" /> {a.location}
                  </div>
                  {a.notes && <div className="text-xs text-muted-foreground/80 mt-1 italic">{a.notes}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <button onClick={() => { resetAll(); navigate("/plan"); }} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold">
          <RotateCcw className="h-3 w-3" /> Plan another journey
        </button>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value }: { icon: typeof Plane; label: string; value: string }) {
  return (
    <div className="card-luxury p-5">
      <Icon className="h-4 w-4 text-gold mb-3" />
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm mt-1 leading-snug">{value}</div>
    </div>
  );
}
