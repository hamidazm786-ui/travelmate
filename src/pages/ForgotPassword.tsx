import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <AuthShell
      title={sent ? "Check your inbox" : "Reset password"}
      subtitle={sent ? `We sent a reset link to ${email}` : "We'll email you a magic reset link."}
      footer={<Link to="/signin" className="inline-flex items-center gap-1 text-gold hover:underline"><ArrowLeft className="h-3 w-3" /> Back to sign in</Link>}
    >
      {sent ? (
        <div className="flex flex-col items-center py-6">
          <div className="relative h-24 w-24 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center animate-fade-up">
            <Mail className="h-10 w-10 text-gold" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-success animate-pulse" />
          </div>
          <p className="text-sm text-muted-foreground mt-6 text-center">If you don't see it in 60 seconds, check your spam folder.</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }} className="space-y-4">
          <label className="block">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">Email</div>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="ti" placeholder="you@journey.com" />
          </label>
          <button className="btn-gold w-full">Send reset link</button>
        </form>
      )}
    </AuthShell>
  );
}
