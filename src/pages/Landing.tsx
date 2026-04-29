import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Plane, Hotel, Compass, Brain, Users, BadgeCheck, RefreshCcw, Database } from "lucide-react";
import { useEffect, useState } from "react";
import { Globe } from "@/components/Globe";
import { CustomCursor } from "@/components/CustomCursor";

const stats = [
  { v: "8",   l: "Agents" },
  { v: "3s",  l: "Avg search" },
  { v: "98%", l: "Budget accuracy" },
  { v: "24/7",l: "Always on" },
];

const destinations = [
  { name: "Kyoto",     country: "Japan",     hue: "from-rose-900/40 to-amber-900/30" },
  { name: "Amalfi",    country: "Italy",     hue: "from-cyan-900/40 to-emerald-900/30" },
  { name: "Marrakech", country: "Morocco",   hue: "from-orange-900/50 to-red-900/30" },
  { name: "Patagonia", country: "Chile",     hue: "from-sky-900/40 to-indigo-900/30" },
];

const agents = [
  { icon: Brain,      name: "Intent Parser",     desc: "Extracts trip intent from your words" },
  { icon: Users,      name: "Profile Loader",    desc: "Pulls past preferences from memory" },
  { icon: BadgeCheck, name: "Budget Checker",    desc: "Validates feasibility before search" },
  { icon: Plane,      name: "Flight Search",     desc: "Compares airlines & routes" },
  { icon: Hotel,      name: "Hotel Search",      desc: "Curates stays by style" },
  { icon: Compass,    name: "Activities Search", desc: "Hand-picks experiences" },
  { icon: RefreshCcw, name: "Itinerary Builder", desc: "Composes day-by-day plan" },
  { icon: Database,   name: "Memory Saver",      desc: "Stores trip for next time" },
];

export default function Landing() {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen noise overflow-x-hidden">
      <CustomCursor />

      {/* nav */}
      <header className="absolute top-0 inset-x-0 z-30">
        <div className="container-luxe flex h-20 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
            <span className="font-display italic text-xl">Travelmate</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/signin" className="text-sm text-foreground/70 hover:text-gold transition-colors">Sign in</Link>
            <Link to="/signup" className="btn-ghost-gold text-sm py-2 px-4">Start planning</Link>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-36 pb-32 min-h-[100vh] flex items-center">
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial-gold)" }} />
        <div
          className="absolute right-[-10%] top-[10%] opacity-90 pointer-events-none"
          style={{ transform: `translateY(${scroll * 0.18}px)` }}
        >
          <Globe size={520} />
        </div>
        <div
          className="absolute left-[-8%] bottom-[5%] opacity-30 pointer-events-none"
          style={{ transform: `translateY(${-scroll * 0.1}px)` }}
        >
          <Globe size={280} />
        </div>

        <div className="container-luxe relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-ink-soft/60 mb-8">
              <Sparkles className="h-3 w-3 text-gold" />
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Powered by 8 LangGraph agents</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
              Every journey,<br />
              <span className="italic gold-text">perfectly</span> planned.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10">
              Eight AI agents collaborate in parallel to find flights, hotels and experiences —
              optimised precisely for your budget.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="btn-gold">
                Start planning <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/signin" className="btn-ghost-gold">Sign in</Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-xl">
              {stats.map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                >
                  <div className="font-display text-3xl md:text-4xl gold-text">{s.v}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-24 relative">
        <div className="container-luxe">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-gold mb-3">— Curated</div>
              <h2 className="font-display text-4xl md:text-5xl">Destinations the agents <span className="italic">love</span></h2>
            </div>
            <Link to="/signup" className="hidden md:inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-gold">
              Explore all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {destinations.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-luxury overflow-hidden aspect-[3/4] group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${d.hue} transition-transform duration-700 group-hover:scale-110`} />
                <div className="absolute inset-0" style={{
                  backgroundImage: "radial-gradient(circle at 30% 30%, hsl(38 42% 59% / 0.15), transparent 60%)",
                }} />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">{d.country}</div>
                  <div className="font-display text-3xl">{d.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / 8 AGENTS */}
      <section className="py-24 bg-ink-soft/40 border-y border-gold/10 relative">
        <div className="container-luxe">
          <div className="max-w-2xl mb-14">
            <div className="font-mono text-xs uppercase tracking-wider text-gold mb-3">— How it works</div>
            <h2 className="font-display text-4xl md:text-5xl mb-4">Eight specialists, one perfect trip.</h2>
            <p className="text-muted-foreground">Sequential reasoning meets parallel search. Each agent owns a single craft.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {agents.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="card-luxury p-6"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="h-10 w-10 rounded-md bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <a.icon className="h-5 w-5 text-gold" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                </div>
                <div className="font-display text-xl mb-2">{a.name}</div>
                <div className="text-sm text-muted-foreground">{a.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="container-luxe text-center max-w-3xl">
          <h2 className="font-display text-5xl md:text-6xl mb-6">
            Your next trip is <span className="italic gold-text">three seconds</span> away.
          </h2>
          <p className="text-muted-foreground mb-10 text-lg">No more endless tabs. Let the agents do the work.</p>
          <Link to="/signup" className="btn-gold">
            Start planning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gold/10 py-10">
        <div className="container-luxe flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold" />
            <span className="font-display italic">Travelmate</span>
          </div>
          <div className="font-mono text-[11px] text-muted-foreground tracking-wider">
            Built with LangGraph · 8 AI Agents · FastAPI · React
          </div>
        </div>
      </footer>
    </div>
  );
}
