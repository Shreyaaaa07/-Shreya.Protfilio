import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, textarea");

      if (cursorZone) {
        setLabel(cursorZone.dataset.cursor || "");
        setHovering(true);
      } else if (interactive) {
        setLabel("");
        setHovering(true);
      } else {
        setLabel("");
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Precision dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.9)] transition-opacity duration-200 ${
          visible ? (label ? "opacity-0" : "opacity-100") : "opacity-0"
        }`}
      />
      {/* Magnetic outer ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color,opacity] duration-200 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          label
            ? "-ml-9 -mt-9 h-18 w-18 border-teal-300/70 bg-teal-300/15 backdrop-blur-sm"
            : hovering
            ? "-ml-6 -mt-6 h-12 w-12 border-teal-300/60 bg-teal-300/10"
            : "-ml-4 -mt-4 h-8 w-8 border-white/30 bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-teal-200 uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
