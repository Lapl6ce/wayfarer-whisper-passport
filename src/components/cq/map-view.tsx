import { SCENE_INFO, SCENES, type SceneName } from "@/lib/cityquest";
import { Stamp } from "./stamp";
import { useGame , useCity } from "./game-provider";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { landmarksFor, collect, markVisited, useCollected, useVisitedStops, type LandmarkId } from "@/lib/landmarks";
import { LANDMARK_LESSONS } from "@/lib/landmark-lessons";
import { useNavigate } from "@tanstack/react-router";
import { LandmarkArt } from "./landmark-icon";
import { CITY_CONFIG } from "@/lib/cities";
import type { StampEntry } from "@/lib/cityquest";
import { cityOf } from "@/lib/trip";

const PINS: Record<SceneName, { x: number; y: number }> = {
  station: { x: 230, y: 250 },
  restaurant: { x: 470, y: 300 },
  market: { x: 680, y: 190 },
};

function Tree({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="7" className="fill-matcha stroke-foreground/30" />;
}

type Fact = { x: number; y: number; title: string; text: string };

const clampPct = (p: number) => Math.min(86, Math.max(14, p));

export function MapView({ stamps: allStamps }: { stamps: StampEntry[] }) {
  const { openScene } = useGame();
  const got = useCollected();
  const visitedStops = useVisitedStops();
  const navigate = useNavigate();
  const cityId = useCity();
  const stamps = allStamps.filter((st) => st.city === cityId).map((st) => st.scene);
  const cfg = CITY_CONFIG[cityId];
  const cityName = cityOf(cityId).name;
  // Keep icon + label fully inside the 900x500 map (label sits 14px below y, ~70px either side of x).
  const LANDMARKS = landmarksFor(cityId).map((l) => ({ ...l, x: Math.min(830, Math.max(70, l.x)), y: Math.min(470, Math.max(60, l.y)) }));
  const [toast, setToast] = useState<{ id: LandmarkId; isNew: boolean } | null>(null);
  const [fact, setFact] = useState<Fact | null>(null);
  const grab = (id: LandmarkId) => {
    setFact(null);
    if (LANDMARK_LESSONS[id]) {
      void navigate({ to: "/landmark/$id", params: { id } });
      return;
    }
    setToast({ id, isNew: collect(id) });
  };
  const go = (s: SceneName) => {
    setFact(null);
    markVisited(`${cityId}:${s}`);
    openScene(s);
  };
  const toastL = toast ? LANDMARKS.find((l) => l.id === toast.id) : undefined;
  const streets = [...Array(14)].map((_, i) => i);
  return (
    <section className="paper tape p-4 sm:p-6">
      <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <div className="min-w-0">
          <p className="font-hand text-2xl text-secondary">Day 1 · {cityName}</p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Where to next?</h1>
        </div>
        <p className="text-right text-sm text-muted-foreground">{stamps.length} / 3 stamps</p>
      </div>
      <p className="mb-4 text-muted-foreground">Explore! Grey pins and landmarks are places you haven't visited yet. Click a pin to start a stop, or a landmark (💬 = conversation lesson).</p>
      <div className="relative">
      <svg viewBox="0 0 900 500" className="h-auto w-full rounded-lg border-4 border-foreground" role="img" aria-label={`Illustrated map of ${cityName} with three stops`}>
        <defs>
          <pattern id="waves" width="30" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 7 Q7.5 0 15 7 T30 7" className="fill-none stroke-card/60" strokeWidth="1.5" />
          </pattern>
        </defs>
        {/* land + bay */}
        <rect width="900" height="500" className="fill-land" />
        {cfg.waterFill && (
          <>
            <path d={cfg.waterFill.d} className="fill-water" />
            <path d={cfg.waterFill.d} fill="url(#waves)" />
            <text x={cfg.waterFill.lx} y={cfg.waterFill.ly} className="fill-secondary font-hand" fontSize="22">{cfg.waterFill.label}</text>
          </>
        )}
        {/* street grid */}
        {streets.map((i) => (
          <g key={i} className="stroke-card" strokeWidth="5">
            <line x1={i * 70 - 40} y1="0" x2={i * 70 + 20} y2="500" />
            <line x1="0" y1={i * 40 + 10} x2="900" y2={i * 40 - 20} />
          </g>
        ))}
        {/* blocks */}
        {[...Array(28)].map((_, i) => (
          <rect key={i} x={40 + ((i * 131) % 820)} y={30 + ((i * 89) % 380)} width={20 + (i % 3) * 10} height="16" rx="3" className="fill-muted stroke-border" />
        ))}
        {cfg.rivers.map((r) => (
          <g key={r.label}>
            <path d={r.d} className="fill-none stroke-water" strokeWidth={r.width} strokeLinecap="round" />
            <text x={r.lx} y={r.ly} className="fill-secondary font-hand" fontSize="18" transform={`rotate(${r.rot} ${r.lx} ${r.ly})`}>{r.label}</text>
          </g>
        ))}
        {/* parks */}
        {cfg.parks.map((k) => (
          <g key={k.label}>
            <ellipse cx={k.cx} cy={k.cy} rx={k.rx} ry={k.ry} className="fill-matcha/50" />
            <Tree x={k.cx - k.rx / 2} y={k.cy - 6} />
            <Tree x={k.cx + k.rx / 2} y={k.cy + 4} />
            <text x={k.cx} y={k.cy + 5} textAnchor="middle" className="fill-foreground/70" fontSize="12">{k.label}</text>
          </g>
        ))}
        {/* Yamanote loop */}
        <ellipse cx="420" cy="260" rx="250" ry="170" className="fill-none stroke-matcha" strokeWidth="6" strokeDasharray="22 6" />
        <text x="190" y="440" className="fill-matcha font-bold" fontSize="13">{cfg.rail}</text>
        {/* landmarks (clickable collectibles) */}
        {LANDMARKS.map((l) => {
          const has = got.includes(l.id);
          return (
            <g
              key={l.id}
              transform={`translate(${l.x - 22} ${l.y - 44})`}
              role="button"
              tabIndex={0}
              aria-label={has ? `${l.name} (collected)` : `Collect ${l.name}`}
              className="group cursor-pointer outline-hidden"
              onMouseEnter={() => setFact({ x: l.x, y: l.y - 46, title: l.name, text: l.fact })}
              onMouseLeave={() => setFact(null)}
              onFocus={() => setFact({ x: l.x, y: l.y - 46, title: l.name, text: l.fact })}
              onBlur={() => setFact(null)}
              onClick={() => grab(l.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  grab(l.id);
                }
              }}
            >
              <circle cx="22" cy="22" r="28" className="fill-accent opacity-0 transition-opacity group-hover:opacity-70 group-focus-visible:opacity-70" />
              <g className={`transition-all group-hover:scale-110 ${has ? "" : "opacity-70"}`} style={{ transformOrigin: "22px 44px" }}>
                <svg width="44" height="44" viewBox="0 0 60 60" className="overflow-visible">
                  <LandmarkArt id={l.id} collected={has} />
                </svg>
              </g>
              <text x="22" y="58" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-foreground">
                {has ? "★ " : ""}{l.name}{LANDMARK_LESSONS[l.id] ? " 💬" : ""}
              </text>
            </g>
          );
        })}
        {cfg.districts.map((d) => (
          <text key={d.t} x={d.x} y={d.y} textAnchor="middle" className="fill-foreground/60 font-display" fontSize="15" fontWeight="700" letterSpacing="2">
            {d.t}
          </text>
        ))}
        {/* route */}
        <path
          d={`M${PINS.station.x} ${PINS.station.y} Q350 330 ${PINS.restaurant.x} ${PINS.restaurant.y} T${PINS.market.x} ${PINS.market.y}`}
          className="fill-none stroke-primary"
          strokeWidth="4"
          strokeDasharray="2 12"
          strokeLinecap="round"
        />
        {/* compass */}
        <g transform="translate(60 60)">
          <circle r="30" className="fill-card stroke-foreground" strokeWidth="2" />
          <path d="M0 -24 L7 0 L0 24 L-7 0Z" className="fill-primary" />
          <text y="-34" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-foreground">N</text>
        </g>
        {SCENES.map((s) => {
          const p = PINS[s];
          const done = stamps.includes(s);
          const seen = done || visitedStops.includes(`${cityId}:${s}`);
          return (
            <g
              key={s}
              transform={`translate(${p.x} ${p.y})`}
              role="button"
              tabIndex={0}
              aria-label={`Go to ${SCENE_INFO[s].title}`}
              className="group cursor-pointer outline-hidden"
              onMouseEnter={() => setFact({ x: p.x, y: p.y - 76, title: SCENE_INFO[s].title, text: cfg.scenes[s].fact })}
              onMouseLeave={() => setFact(null)}
              onFocus={() => setFact({ x: p.x, y: p.y - 76, title: SCENE_INFO[s].title, text: cfg.scenes[s].fact })}
              onBlur={() => setFact(null)}
              onClick={() => go(s)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  go(s);
                }
              }}
            >
              <circle r="46" cy="-36" className="fill-accent opacity-0 transition-opacity group-hover:opacity-70 group-focus-visible:opacity-70" />
              <g className={`transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:scale-110 group-focus-visible:grayscale-0 ${seen ? "" : "opacity-60 grayscale"}`}>
              <path d="M0 0 C-30 -30 -30 -70 0 -70 C30 -70 30 -30 0 0Z" className={done ? "fill-matcha stroke-foreground" : "fill-primary stroke-foreground"} strokeWidth="3" transform="translate(0 0)" />
              <circle cy="-46" r="18" className="fill-card" />
              <text textAnchor="middle" y="-38" fontSize="22">{cfg.scenes[s].emoji}</text>
              <rect x="-70" y="8" width="140" height="42" rx="8" className="fill-card stroke-foreground transition-colors group-hover:fill-accent" strokeWidth="2" />
              <text textAnchor="middle" y="28" className="fill-foreground font-display" fontSize="16" fontWeight="700">{SCENE_INFO[s].title}</text>
              <text textAnchor="middle" y="44" className="fill-muted-foreground" fontSize="11">{done ? "Stamped ✓" : cfg.scenes[s].place}</text>
              </g>
            </g>
          );
        })}
      </svg>
        {fact && (
          <div
            aria-hidden
            className="pointer-events-none absolute z-10 w-max max-w-[220px] rounded-xl border-2 border-foreground bg-card px-3 py-2 text-center shadow-[3px_3px_0_0_rgba(0,0,0,0.18)]"
            style={{
              left: `${clampPct((fact.x / 900) * 100)}%`,
              top: `${(fact.y / 500) * 100}%`,
              transform: "translate(-50%, calc(-100% - 10px))",
            }}
          >
            <p className="font-display text-sm font-bold">{fact.title}</p>
            <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{fact.text}</p>
          </div>
        )}
      </div>
      {toastL && toast && (
        <div role="status" className="mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl bg-accent p-4 text-accent-foreground">
          <svg viewBox="0 0 60 60" className="animate-pop size-14" aria-hidden><LandmarkArt id={toastL.id} collected /></svg>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold">{toast.isNew ? `New collectible: ${toastL.name}!` : `${toastL.name} — already collected`}</p>
            <p className="text-sm">{toastL.fact}</p>
          </div>
          <Link to="/collection" className="rounded-full bg-card px-4 py-2 text-sm font-bold">View ({got.length}/{LANDMARKS.length})</Link>
        </div>
      )}
      {stamps.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-4">
          {stamps.map((s) => <Stamp key={s} scene={s} className="size-20" />)}
        </div>
      )}
    </section>
  );
}
