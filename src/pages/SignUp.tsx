import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Github, Mail } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { toast } from "sonner";
import { useTravelmate } from "@/lib/store";

function strength(pw: string): { score: 0|1|2|3; label: string; color: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { score: 0 as const, label: "Too short", color: "bg-destructive" },
    { score: 1 as const, label: "Weak",      color: "bg-destructive" },
    { score: 2 as const, label: "Fair",      color: "bg-warning" },
    { score: 3 as const, label: "Strong",    color: "bg-success" },
  ];
  return map[s];
}

export default function SignUp() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const setUserName = useTravelmate((s) => s.setUserName);
  const setUserEmail = useTravelmate((s) => s.setUserEmail);

  const st = useMemo(() => strength(pw), [pw]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || pw.length < 6) { toast.error("Please complete the form"); return; }
    if (pw !== pw2) { toast.error("Passwords do not match"); return; }
    
    // Save user data to store
    setUserName(name);
    setUserEmail(email);
    
    toast.success("Account created (demo)");
    navigate("/dashboard");
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Begin your first AI-planned journey."
      footer={<>Already have an account? <Link to="/signin" className="text-gold hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full name">
          <input value={name} onChange={(e) => setName(e.target.value)} className="ti" placeholder="Hamid Khan" />
        </Field>
        <Field label="Email">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="ti" placeholder="you@journey.com" />
        </Field>
        <Field label="Password">
          <div className="relative">
            <input value={pw} onChange={(e) => setPw(e.target.value)} type={show ? "text" : "password"} className="ti pr-10" placeholder="••••••••" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {pw.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1 h-1">
                {[0,1,2].map((i) => (
                  <div key={i} className={`flex-1 rounded-full transition-all ${i <= st.score ? st.color : "bg-muted"}`} />
                ))}
              </div>
              <div className="font-mono text-[10px] text-muted-foreground mt-1 uppercase tracking-wider">{st.label}</div>
            </div>
          )}
        </Field>
        <Field label="Confirm password">
          <input value={pw2} onChange={(e) => setPw2(e.target.value)} type={show ? "text" : "password"} className="ti" placeholder="••••••••" />
        </Field>

        <button className="btn-gold w-full mt-2">Create your account</button>
      </form>

      <Divider />

      <div className="space-y-2">
        <button className="btn-ghost-gold w-full text-sm" onClick={() => toast("Google sign-in is demo only")}>
          <Mail className="h-4 w-4" /> Continue with Google
        </button>
        <button className="btn-ghost-gold w-full text-sm" onClick={() => toast("GitHub sign-in is demo only")}>
          <Github className="h-4 w-4" /> Continue with GitHub
        </button>
      </div>
    </AuthShell>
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

function Divider() {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">or</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
