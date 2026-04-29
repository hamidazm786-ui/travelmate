import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Globe2 } from "lucide-react";

export function AuthShell({ title, subtitle, children, footer }: {
  title: string; subtitle?: string; children: ReactNode; footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen noise flex items-center justify-center px-6 py-16 relative">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-radial-gold)" }} />
      <div className="absolute top-6 left-6">
        <Link to="/" className="flex items-center gap-2">
          <Globe2 className="h-5 w-5 text-gold" />
          <span className="font-display italic text-xl">Travelmate</span>
        </Link>
      </div>

      <div className="w-full max-w-md">
        <div className="card-luxury p-8 md:p-10 gold-glow animate-fade-up">
          <h1 className="font-display text-4xl mb-2 text-center">{title}</h1>
          {subtitle && <p className="text-center text-muted-foreground mb-8 text-sm">{subtitle}</p>}
          {children}
        </div>
        {footer && <div className="text-center text-sm text-muted-foreground mt-6">{footer}</div>}
      </div>
    </div>
  );
}
