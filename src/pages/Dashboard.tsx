import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, MapPin, PiggyBank, Plane, Sparkles, TrendingUp } from "lucide-react";
import { useTravelmate } from "@/lib/store";

const stats = [
  { icon: Plane,       label: "Total trips",      value: "12" },
  { icon: Globe2,      label: "Countries",        value: "8" },
  { icon: PiggyBank,   label: "Saved",            value: "$3,240" },
  { icon: TrendingUp,  label: "Favourite",        value: "Japan" },
];

const recommended = [
  { name: "Hokkaido",    note: "Snow & sushi season opens" },
  { name: "Santorini",   note: "Quiet shoulder season" },
  { name: "Cape Town",   note: "Summer • whale watching" },
];

const activity = [
  "Booked Granbell Shibuya · Tokyo",
  "Saved itinerary for Lisbon weekender",
  "Budget loop optimised Iceland trip ($340 saved)",
];

export default function Dashboard() {
  const history = useTravelmate((s) => s.history);
  const userName = useTravelmate((s) => s.userName);

  return (
    <div className="container-luxe py-10 md:py-14 stagger-fade">
      <div>
        <div className="font-mono text-xs uppercase tracking-wider text-gold mb-2">— Today</div>
        <h1 className="font-display text-4xl md:text-6xl">
          Good morning, <span className="italic">{userName}</span>
        </h1>
        <p className="text-muted-foreground mt-3">Where shall the agents take you next?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {stats.map((s) => (
          <div key={s.label} className="card-luxury p-5">
            <s.icon className="h-4 w-4 text-gold mb-3" />
            <div className="font-display text-3xl">{s.value}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="relative mt-8 rounded-[var(--radius)] overflow-hidden p-8 md:p-12"
        style={{ background: "var(--gradient-gold)" }}
      >
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 80% 20%, hsl(0 0% 100% / 0.4), transparent 50%)",
        }} />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink/70 mb-3">— Plan a new trip</div>
            <div className="font-display text-3xl md:text-5xl text-ink leading-tight max-w-lg">
              Your perfect itinerary, <span className="italic">in three seconds.</span>
            </div>
          </div>
          <Link to="/plan" className="inline-flex items-center gap-2 bg-ink text-foreground px-6 py-3 rounded-md hover:bg-ink-soft transition-colors">
            <Sparkles className="h-4 w-4 text-gold" /> Launch agents <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 mt-10">
        <div className="lg:col-span-2">
          <SectionTitle title="Recent trips" />
          <div className="grid sm:grid-cols-2 gap-4">
            {history.slice(0, 4).map((t) => (
              <div key={t.id} className="card-luxury p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-display text-xl">{t.destination}</div>
                    <div className="font-mono text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">{t.start_date} → {t.end_date}</div>
                  </div>
                  <span className="chip-gold">{t.travel_style}</span>
                </div>
                <div className="flex items-center justify-between mt-5">
                  <div className="font-display text-2xl gold-text">${t.total_cost.toLocaleString()}</div>
                  <Link to="/history" className="text-xs text-foreground/70 hover:text-gold inline-flex items-center gap-1">View <ArrowRight className="h-3 w-3" /></Link>
                </div>
              </div>
            ))}
          </div>

          <SectionTitle title="Recommended for you" className="mt-10" />
          <div className="grid sm:grid-cols-3 gap-4">
            {recommended.map((r) => (
              <div key={r.name} className="card-luxury p-5">
                <MapPin className="h-4 w-4 text-gold mb-3" />
                <div className="font-display text-xl">{r.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{r.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle title="Trip history" />
          <div className="card-luxury p-5 space-y-3">
            {history.slice(0, 5).map((t) => (
              <div key={t.id} className="flex items-center justify-between pb-3 border-b border-border last:border-0 last:pb-0">
                <div>
                  <div className="text-sm">{t.destination}</div>
                  <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{t.start_date}</div>
                </div>
                <div className="font-mono text-xs text-gold">${t.total_cost}</div>
              </div>
            ))}
          </div>

          <SectionTitle title="Agent activity" className="mt-8" />
          <div className="card-luxury p-5 space-y-3">
            {activity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold flex-shrink-0" />
                <div className="text-sm text-foreground/80">{a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${className}`}>
      <div className="h-px flex-1 bg-border" />
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{title}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
