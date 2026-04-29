interface Props { className?: string; size?: number }

export function Globe({ className = "", size = 320 }: Props) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full" style={{
        background: "radial-gradient(circle at 35% 30%, hsl(38 42% 59% / 0.18), transparent 60%)",
        filter: "blur(4px)",
      }} />
      <svg
        viewBox="0 0 200 200"
        width={size} height={size}
        className="animate-spin-slow drop-shadow-[0_0_30px_hsl(38_42%_59%/0.25)]"
        aria-hidden
      >
        <defs>
          <radialGradient id="globeFill" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="hsl(38 42% 59% / 0.18)" />
            <stop offset="60%" stopColor="hsl(240 22% 6% / 0.95)" />
            <stop offset="100%" stopColor="hsl(240 22% 4%)" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#globeFill)" stroke="hsl(38 42% 59% / 0.5)" strokeWidth="0.6" />
        {/* longitude */}
        {Array.from({ length: 9 }).map((_, i) => {
          const rx = 90 - i * 11;
          return <ellipse key={`lon${i}`} cx="100" cy="100" rx={rx} ry="90" fill="none" stroke="hsl(38 42% 59% / 0.22)" strokeWidth="0.4" />;
        })}
        {/* latitude */}
        {Array.from({ length: 7 }).map((_, i) => {
          const ry = 12 + i * 12;
          return <ellipse key={`lat${i}`} cx="100" cy="100" rx="90" ry={ry} fill="none" stroke="hsl(38 42% 59% / 0.22)" strokeWidth="0.4" />;
        })}
        {/* equator highlight */}
        <line x1="10" y1="100" x2="190" y2="100" stroke="hsl(38 42% 59% / 0.45)" strokeWidth="0.6" />
        <line x1="100" y1="10" x2="100" y2="190" stroke="hsl(38 42% 59% / 0.35)" strokeWidth="0.5" strokeDasharray="2 3" />
        {/* dots representing cities */}
        {[
          [55, 70], [130, 60], [70, 120], [140, 130], [100, 95], [80, 50], [150, 90], [60, 150],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.8" fill="hsl(38 50% 64%)" opacity="0.9" />
        ))}
      </svg>
    </div>
  );
}
