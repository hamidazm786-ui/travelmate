import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Github, Mail } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { toast } from "sonner";

export default function SignIn() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !pw) { toast.error("Enter your credentials"); return; }
    toast.success("Welcome back (demo)");
    navigate("/dashboard");
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="The agents are warmed up."
      footer={<>Don't have an account? <Link to="/signup" className="text-gold hover:underline">Sign up</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">Email</div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="ti" placeholder="you@journey.com" />
        </label>
        <label className="block">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">Password</div>
          <div className="relative">
            <input value={pw} onChange={(e) => setPw(e.target.value)} type={show ? "text" : "password"} className="ti pr-10" placeholder="••••••••" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
            <input type="checkbox" className="accent-[hsl(var(--gold))]" /> Remember me
          </label>
          <Link to="/forgot" className="text-gold hover:underline">Forgot password?</Link>
        </div>

        <button className="btn-gold w-full mt-2">Sign in</button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">or</span>
        <div className="h-px flex-1 bg-border" />
      </div>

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
