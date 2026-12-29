import { heroApps } from "../data/site";

export function OrbitFallback({ live = false }: { live?: boolean }) {
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[540px]" aria-hidden={live}>
      {/* Concentric orbital rings */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[356px] w-[356px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38BDF8]/20" />

      {/* Central 3D-style glowing sphere */}
      <div className="absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_30%_28%,#eff6ff_0%,#4f8cff_42%,#1e1b4b_82%)] shadow-[0_0_90px_rgba(79,140,255,0.55)] ring-1 ring-white/25" />

      {/* Orbiting upright pills */}
      <div className="orbit-spin absolute inset-0">
        {heroApps.map((name, index) => {
          const angle = (index / heroApps.length) * Math.PI * 2;
          return (
            <div
              key={name}
              className="absolute top-1/2 left-1/2"
              style={{ transform: `translate(-50%, -50%) rotate(${angle}rad) translateY(-178px)` }}
            >
              <div style={{ transform: `rotate(${-angle}rad)` }}>
                <div className="orbit-counter flex items-center gap-2 rounded-full border border-white/15 bg-[#0F172A]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                  {name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
