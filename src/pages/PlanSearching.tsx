import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, RefreshCw, AlertTriangle } from "lucide-react";
import { useTravelmate } from "@/lib/store";
import { runDemoPipeline, type StreamEvent } from "@/lib/demoPipeline";

export default function PlanSearching() {
  const navigate = useNavigate();
  const tripInput = useTravelmate((s) => s.tripInput);
  const agents = useTravelmate((s) => s.agents);
  const logs = useTravelmate((s) => s.logs);
  const retryCount = useTravelmate((s) => s.retryCount);
  const setAgentStatus = useTravelmate((s) => s.setAgentStatus);
  const addLog = useTravelmate((s) => s.addLog);
  const incrementRetry = useTravelmate((s) => s.incrementRetry);
  const resetAgents = useTravelmate((s) => s.resetAgents);
  const clearLogs = useTravelmate((s) => s.clearLogs);
  const resetRetry = useTravelmate((s) => s.resetRetry);
  const setReviewData = useTravelmate((s) => s.setReviewData);
  const setPhase = useTravelmate((s) => s.setPhase);
  const ranRef = useRef(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tripInput) { navigate("/plan"); return; }
    if (ranRef.current) return;
    ranRef.current = true;

    resetAgents(); clearLogs(); resetRetry();

    // Prefer the real backend result when available
    const travelPlan = useTravelmate.getState().travelPlan;
    if (travelPlan) {
      const toId = (prefix: string, i: number) => `${prefix}-${Date.now()}-${i}`;

      const flights = (travelPlan.flights || []).map((f, i) => ({
        id: toId('f', i),
        airline: f.airline,
        flight_number: f.notes ? String(f.notes).slice(0, 8) : '',
        depart_time: f.duration ? 'TBD' : 'TBD',
        arrive_time: 'TBD',
        duration: f.duration || 'TBD',
        stops: 0,
        cabin: 'Economy',
        price: Math.round(f.estimated_price_usd || 0),
      }));

      const hotels = (travelPlan.hotels || []).map((h, i) => ({
        id: toId('h', i),
        name: h.name,
        stars: Math.round(h.rating || 4),
        location: h.location,
        amenities: h.amenities || [],
        rating: h.rating || 4.0,
        reviews: 0,
        price_per_night: Math.round(h.price_per_night_usd || 0),
      }));

      const activities = (travelPlan.activities || []).map((a, i) => ({
        id: toId('a', i),
        name: a.name,
        category: (a as any).category || 'sightseeing',
        description: (a as any).description || a.name,
        duration: a.duration || '2-3 hours',
        best_time: 'All year',
        location: travelPlan.destination,
        price: Math.round((a as any).estimated_cost_usd || 0),
      }));

      const reviewData = {
        flights,
        hotels,
        activities,
        budget: { total: travelPlan.budget_usd || 0, spent_estimate: Math.round(travelPlan.total_estimated_cost_usd || 0), currency: 'USD' },
      };

      setReviewData(reviewData as any);
      setPhase('reviewing');
      setTimeout(() => navigate('/plan/review'), 600);
      return;
    }

    const controller = new AbortController();

    runDemoPipeline({
      destination: tripInput.destination,
      origin: tripInput.origin,
      budget: tripInput.budget,
      travelers: tripInput.travelers,
      signal: controller.signal,
      onEvent: (e: StreamEvent) => {
        if (e.type === "agent_start")  setAgentStatus(e.agent, "running");
        if (e.type === "agent_done")   setAgentStatus(e.agent, "done", e.message);
        if (e.type === "agent_error")  setAgentStatus(e.agent, "error", e.message);
        if (e.type === "log")          addLog(e.line);
        if (e.type === "budget_retry") { incrementRetry(); addLog(`[budget_loop] ${e.message}`); }
        if (e.type === "awaiting_review") {
          setReviewData(e.data);
          setPhase("reviewing");
          setTimeout(() => navigate("/plan/review"), 800);
        }
      },
    });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const sequential = agents.filter((a) => !a.parallel);
  const parallel = agents.filter((a) => a.parallel);
  const done = agents.filter((a) => a.status === "done").length;

  return (
    <div className="container-luxe py-10 stagger-fade">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-gold mb-2">— Module 4 · Agentic search</div>
          <h1 className="font-display text-4xl md:text-5xl">Eight agents at work.</h1>
          <p className="text-muted-foreground mt-2">
            {tripInput?.origin} → {tripInput?.destination} · ${tripInput?.budget.toLocaleString()} · {tripInput?.travelers} traveller(s)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground">{done}/8 complete</span>
          <div className="w-48 h-1.5 rounded-full bg-ink-soft overflow-hidden">
            <div className="h-full bg-gradient-to-r from-gold-deep to-gold-bright transition-all duration-700" style={{ width: `${(done / 8) * 100}%` }} />
          </div>
        </div>
      </div>

      {retryCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="card-luxury p-4 border-warning/40 bg-warning/5 mb-6 flex items-center gap-3"
        >
          <RefreshCw className="h-4 w-4 text-warning animate-spin" />
          <div>
            <div className="text-warning font-medium text-sm">Budget optimisation loop — Retry {retryCount}/3</div>
            <div className="text-xs text-muted-foreground">Searching for cheaper flight + hotel combinations</div>
          </div>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sequential */}
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Sequential pipeline</div>
          <div className="space-y-3">
            {sequential.map((a) => <AgentCard key={a.id} a={a} />)}
          </div>
        </div>

        {/* Parallel + terminal */}
        <div className="space-y-6">
          <div className="card-luxury p-5 border-gold/40">
            <div className="flex items-center justify-between mb-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-gold">Parallel execution · Module 4</div>
              <span className="font-mono text-[10px] text-muted-foreground">3 agents in parallel</span>
            </div>
            <div className="space-y-3">
              {parallel.map((a) => <AgentCard key={a.id} a={a} />)}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Live log</div>
            <div className="terminal h-64 overflow-y-auto">
              {logs.map((l, i) => (
                <div key={i} className={`leading-relaxed ${i === logs.length - 1 ? "text-gold" : "text-muted-foreground"}`}>
                  <span className="text-gold/60">›</span> {l}
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentCard({ a }: { a: ReturnType<typeof useTravelmate.getState>["agents"][number] }) {
  const status = a.status;
  return (
    <motion.div
      layout
      className={`card-luxury p-4 ${status === "running" ? "scan-line border-gold/40" : ""} ${status === "done" ? "border-success/30" : ""} ${status === "error" ? "border-destructive/40" : ""}`}
    >
      <div className="flex items-center gap-3">
        <span
          className="h-2.5 w-2.5 rounded-full flex-shrink-0"
          style={{ background: a.color, boxShadow: status === "running" ? `0 0 12px ${a.color}` : undefined }}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{a.name}</span>
            <StatusBadge status={status} />
          </div>
          {a.message && <div className="text-xs text-muted-foreground mt-1">{a.message}</div>}
        </div>
      </div>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "waiting") return <span className="font-mono text-[9px] uppercase text-muted-foreground/60">Waiting</span>;
  if (status === "running") return <span className="font-mono text-[9px] uppercase text-gold inline-flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Running</span>;
  if (status === "done")    return <span className="font-mono text-[9px] uppercase text-success inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Done</span>;
  if (status === "error")   return <span className="font-mono text-[9px] uppercase text-destructive inline-flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> Error</span>;
  if (status === "retrying")return <span className="font-mono text-[9px] uppercase text-warning inline-flex items-center gap-1"><RefreshCw className="h-3 w-3 animate-spin" /> Retrying</span>;
  return null;
}
