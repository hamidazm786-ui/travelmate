import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const tick = () => {
      setTrail((t) => ({ x: t.x + (pos.x - t.x) * 0.18, y: t.y + (pos.y - t.y) * 0.18 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, pos]);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed z-[9999] h-2 w-2 rounded-full bg-gold mix-blend-difference"
        style={{ left: pos.x - 4, top: pos.y - 4, transition: "transform 80ms ease" }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed z-[9998] h-8 w-8 rounded-full border border-gold/50"
        style={{ left: trail.x - 16, top: trail.y - 16 }}
      />
    </>
  );
}
