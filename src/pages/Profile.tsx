import { useState, useEffect } from "react";
import { Camera, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useTravelmate } from "@/lib/store";

const styles = ["budget", "comfort", "luxury"] as const;
const tags = ["Mountains", "Coastline", "Cities", "Deserts", "Tropics"];

export default function Profile() {
  const storedName = useTravelmate((s) => s.userName);
  const storedEmail = useTravelmate((s) => s.userEmail);
  const setUserName = useTravelmate((s) => s.setUserName);
  const setUserEmail = useTravelmate((s) => s.setUserEmail);

  const [name, setName] = useState(storedName);
  const [email, setEmail] = useState(storedEmail);
  const [style, setStyle] = useState<typeof styles[number]>("comfort");
  const [favs, setFavs] = useState<string[]>(["Cities", "Coastline"]);

  useEffect(() => {
    setName(storedName);
    setEmail(storedEmail);
  }, [storedName, storedEmail]);

  const handleSave = () => {
    setUserName(name);
    setUserEmail(email);
    toast.success("Profile updated!");
  };

  return (
    <div className="container-luxe py-10 max-w-4xl stagger-fade">
      <div className="mb-8">
        <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-2">— Account</div>
        <h1 className="font-display text-4xl md:text-6xl">Profile</h1>
      </div>

      <div className="card-luxury p-6 md:p-8">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-gold to-gold-deep flex items-center justify-center font-display text-2xl text-ink">{name.split(" ").map(n => n[0]).join("")}</div>
            <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-ink border border-gold/40 flex items-center justify-center hover:bg-gold/10">
              <Camera className="h-3 w-3 text-gold" />
            </button>
          </div>
          <div className="flex-1 grid sm:grid-cols-2 gap-3">
            <Field label="Name"><input className="ti" value={name} onChange={(e) => setName(e.target.value)} /></Field>
            <Field label="Email"><input className="ti" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          </div>
        </div>
        <button onClick={handleSave} className="btn-gold mt-6">Save account changes</button>
      </div>

      <div className="card-luxury p-6 md:p-8 mt-6">
        <div className="font-mono text-[10px] uppercase tracking-wider text-gold mb-5">Preferences</div>

        <div className="space-y-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Travel style</div>
            <div className="flex gap-2">
              {styles.map((s) => (
                <button key={s} onClick={() => setStyle(s)}
                  className={`px-4 py-2 rounded-md border text-sm capitalize transition-all ${style === s ? "border-gold bg-gold/10 text-gold" : "border-gold/15 text-foreground/70 hover:border-gold/40"}`}
                >{s}</button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">Favourite destinations</div>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => {
                const sel = favs.includes(t);
                return (
                  <button key={t} onClick={() => setFavs((arr) => sel ? arr.filter((x) => x !== t) : [...arr, t])}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-all ${sel ? "border-gold bg-gold/10 text-gold" : "border-gold/15 text-foreground/70 hover:border-gold/40"}`}
                  >{t}</button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Dietary requirements"><input className="ti" placeholder="Vegetarian, no shellfish" /></Field>
            <Field label="Accessibility"><input className="ti" placeholder="Step-free access preferred" /></Field>
          </div>
        </div>

        <button onClick={() => toast.success("Preferences saved")} className="btn-gold mt-8">Save changes</button>
      </div>

      <div className="grid sm:grid-cols-4 gap-4 mt-6">
        {[
          { l: "Total trips",       v: "12" },
          { l: "Countries",         v: "8"  },
          { l: "Total spent",       v: "$23k" },
          { l: "Avg duration",      v: "9d" },
        ].map((s) => (
          <div key={s.l} className="card-luxury p-5">
            <div className="font-display text-3xl">{s.v}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="card-luxury p-6 mt-6 border-destructive/30">
        <div className="font-mono text-[10px] uppercase tracking-wider text-destructive mb-3">Danger zone</div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Permanently delete your account and all trip history.</p>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-destructive/40 text-destructive hover:bg-destructive/10 text-sm">
            <Trash2 className="h-4 w-4" /> Delete account
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">{label}</div>
      {children}
    </label>
  );
}
