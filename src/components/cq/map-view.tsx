import { SCENE_INFO, SCENES, type SceneName } from "@/lib/cityquest";
import { Stamp } from "./stamp";

const PINS: Record<SceneName, { x: number; y: number }> = {
  station: { x: 210, y: 300 },
  restaurant: { x: 470, y: 180 },
  market: { x: 720, y: 330 },
};

export function MapView({ stamps }: { stamps: string[] }) {
  return (
    <section className="paper tape p-4 sm:p-6">
      <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p className="font-hand text-2xl text-secondary">Day 1 · Tokyo</p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Where to next?</h1>
        </div>
        <p className="text-right text-sm text-muted-foreground">
          {stamps.length} / 3 stamps
        </p>
      </div>
      <p className="mb-4 text-muted-foreground">Say which stop you want to visit. Any order works.</p>
      <svg viewBox="0 0 900 460" className="h-auto w-full rounded-lg" role="img" aria-label="Map of Tokyo with three stops">
        <rect width="900" height="460" className="fill-water" />
        <path d="M0 60 Q180 20 340 70 T640 50 T900 90 V400 Q760 440 620 400 T320 420 T0 380Z" className="fill-land" />
        <path d="M60 420 Q300 300 520 360 T900 300" className="fill-none stroke-water" strokeWidth="18" strokeLinecap="round" />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={90 + i * 85} y={110 + ((i * 53) % 160)} width="34" height="26" rx="4" className="fill-muted stroke-border" />
        ))}
        <path
          d={`M${PINS.station.x} ${PINS.station.y} Q340 160 ${PINS.restaurant.x} ${PINS.restaurant.y} T${PINS.market.x} ${PINS.market.y}`}
          className="fill-none stroke-secondary"
          strokeWidth="3"
          strokeDasharray="8 10"
        />
        <text x="760" y="80" className="fill-secondary font-hand" fontSize="28">N ↑</text>
        {SCENES.map((s) => {
          const p = PINS[s];
          const done = stamps.includes(s);
          return (
            <g key={s} transform={`translate(${p.x} ${p.y})`}>
              <circle r="34" className={done ? "fill-matcha" : "fill-card stroke-primary"} strokeWidth="4" />
              <text textAnchor="middle" dy="10" fontSize="30">{SCENE_INFO[s].emoji}</text>
              <text textAnchor="middle" y="62" className="fill-foreground font-display" fontSize="20" fontWeight="700">
                {SCENE_INFO[s].title}
              </text>
              <text textAnchor="middle" y="84" className="fill-muted-foreground" fontSize="14">
                {done ? "Stamped ✓" : SCENE_INFO[s].place}
              </text>
            </g>
          );
        })}
      </svg>
      {stamps.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-4">
          {stamps.map((s) => <Stamp key={s} scene={s} className="size-20" />)}
        </div>
      )}
    </section>
  );
}
