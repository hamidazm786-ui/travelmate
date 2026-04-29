import { Link } from "react-router-dom";
import { Plane, Trash2 } from "lucide-react";
import { useTravelmate } from "@/lib/store";

export default function History() {
  const history = useTravelmate((s) => s.history);
  const remove = useTravelmate((s) => s.removeHistory);

  return (
    <div className="container-luxe py-10 stagger-fade">
      <div className="mb-8">
        <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-2">— Archive</div>
        <h1 className="font-display text-4xl md:text-6xl">My trips</h1>
      </div>

      {history.length === 0 ? (
        <div className="card-luxury p-12 text-center">
          <Plane className="h-10 w-10 text-gold/50 mx-auto mb-4" />
          <h2 className="font-display text-2xl">No trips yet</h2>
          <p className="text-muted-foreground mt-2 mb-6">Your future journeys will live here.</p>
          <Link to="/plan" className="btn-gold inline-flex">Plan your first trip</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {history.map((t) => (
            <div key={t.id} className="card-luxury p-6 group">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-2xl">{t.destination}</div>
                  <div className="font-mono text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">
                    {t.start_date} → {t.end_date}
                  </div>
                </div>
                <span className="chip-gold">{t.travel_style}</span>
              </div>
              <div className="flex items-end justify-between mt-6">
                <div>
                  <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">Total</div>
                  <div className="font-display text-3xl gold-text">${t.total_cost.toLocaleString()}</div>
                </div>
                <button onClick={() => remove(t.id)} className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-md hover:bg-destructive/10 text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
