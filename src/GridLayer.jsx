import { useEffect, useState } from "react";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const lerp = (a, b, t) => a + (b - a) * t;

export default function GridLayer() {
  const [scroll, setScroll] = useState(0);
  const [vh, setVh] = useState(window.innerHeight);

  useEffect(() => {
    let lastW = window.innerWidth;

    const update = () => {
      setScroll(window.scrollY);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const widthChanged = w !== lastW;
      lastW = w;

      setVh((prev) => {
        // real resize or rotation: trust the new height
        if (widthChanged || Math.abs(h - prev) > 150) return h;
        // URL bar sliding (small change): keep the largest height seen
        return Math.max(prev, h);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const vw = window.innerWidth;
  const isDesktop = vw >= 640;

  // ---------- block 3 (enlarges) ----------
  const baseY3 = (isDesktop ? 3 : 3.1) * vh;   // desktop, mobile (tune freely)
  const blockTop = baseY3 - scroll * 1.5;
  const t = clamp((vh - blockTop) / vh);

  const startW = (isDesktop ? 0.48 : 0.82) * vw;
  const startH = (isDesktop ? 0.7 : 0.5) * vh;
  const startLeft = 0.04 * vw;

  const block3 = {
    left: `${lerp(startLeft, 0, t)}px`,
    top: `${Math.max(0, blockTop) * (1 - t)}px`,
    width: `${lerp(startW, vw, t)}px`,
    height: `${lerp(startH, vh, t)}px`,
  };

  return (
    <div className="fixed top-0 left-0 w-full h-[100lvh] pointer-events-none">
      {/* BLOCK 3*/}
      <div className="absolute bg-white" style={block3} />
      

      <div className="absolute inset-0 flex">

        {/* LEFT MARGIN */}
        <div className="w-[4%] border-l border-white/0" />

        {/* COLUMN 1 */}
        <div className="relative w-[82%] sm:w-[48%] border-l border-red-500/0 overflow-hidden">
          {/* block 1 */}
          <div
            className="absolute w-full sm:min-h-[70lvh] sm:[--base-y:29lvh] [--base-y:29lvh] h-[50lvh] bg-white mix-blend-difference"
            style={{
              transform: `translateY(calc(var(--base-y) - ${scroll * 1.5}px))`,
            }}
          />
          {/* block 2 */}
          <div
            className="absolute w-full sm:min-h-[70lvh] sm:[--base-y:193lvh] [--base-y:185lvh] h-[50lvh] bg-white mix-blend-difference"
            style={{
              transform: `translateY(calc(var(--base-y) - ${scroll * 1.5}px))`,
            }}
          />
          {/* block 4 (black) */}
          <div
            className="absolute w-full sm:min-h-[70lvh] sm:[--base-y:370lvh] [--base-y:357lvh] h-[50lvh] bg-black"
            style={{
              transform: `translateY(calc(var(--base-y) - ${scroll * 1.5}px))`,
            }}
          />
        </div>

        {/* GAP */}
        <div className="w-[9%] border-l border-green-500/0" />

        {/* COLUMN 2 */}
        <div className="relative w-[18%] hidden sm:block border-l sm:border-amber-400/0 border-white/0 overflow-hidden">
          <div
            className="absolute w-full h-[20lvh] sm:min-h-[35lvh] bg-white top-[45lvh]"
            style={{ transform: `translateY(${scroll * 0.7}px)` }}
          />
          <div
            className="absolute w-full h-[20lvh] sm:min-h-[35lvh] bg-white sm:bg-white -top-[69lvh]"
            style={{ transform: `translateY(${scroll * 0.7}px)` }}
          />
        </div>

        {/* FILL */}
        <div className="flex-1 border-l border-white/0" />
      </div>
    </div>
  );
}