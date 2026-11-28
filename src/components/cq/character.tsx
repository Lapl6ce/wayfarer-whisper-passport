import type { ReactNode } from "react";
import type { SceneName } from "@/lib/cityquest";

export interface Look { name: string; role: string; hat: "cap" | "chef" | "band"; outfit: string; bg: string }

const LOOK: Record<SceneName, Look> = {
  station: { name: "Tanaka-san", role: "Station staff", hat: "cap", outfit: "fill-secondary", bg: "fill-water" },
  restaurant: { name: "Yamada-san", role: "Ramen chef", hat: "chef", outfit: "fill-card", bg: "fill-accent" },
  market: { name: "Sato-san", role: "Market vendor", hat: "band", outfit: "fill-primary", bg: "fill-sakura" },
};

export function characterName(s: SceneName) {
  return LOOK[s];
}

function Backdrop({ scene }: { scene: SceneName }) {
  if (scene === "station")
    return (
      <g>
        <rect width="400" height="300" className="fill-water" />
        <rect y="200" width="400" height="100" className="fill-muted" />
        <rect x="20" y="40" width="160" height="40" rx="6" className="fill-secondary" />
        <text x="100" y="67" textAnchor="middle" className="fill-card font-jp" fontSize="20">新宿 Shinjuku</text>
        <rect x="250" y="30" width="120" height="50" rx="6" className="fill-foreground" />
        <text x="310" y="52" textAnchor="middle" className="fill-accent" fontSize="13">14 山手線</text>
        <text x="310" y="70" textAnchor="middle" className="fill-matcha" fontSize="11">Shibuya 12:04</text>
        <rect y="190" width="400" height="10" className="fill-accent" />
      </g>
    );
  if (scene === "restaurant")
    return (
      <g>
        <rect width="400" height="300" className="fill-accent" />
        {[40, 120, 200, 280, 360].map((x) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2="22" className="stroke-foreground" />
            <ellipse cx={x} cy="40" rx="16" ry="22" className="fill-primary" />
          </g>
        ))}
        <rect x="30" y="90" width="80" height="80" className="fill-card stroke-border" />
        <text x="70" y="125" textAnchor="middle" className="font-jp fill-foreground" fontSize="16">ラーメン</text>
        <text x="70" y="150" textAnchor="middle" className="fill-primary" fontSize="14">¥900</text>
        <rect y="230" width="400" height="70" className="fill-foreground" />
      </g>
    );
  return (
    <g>
      <rect width="400" height="300" className="fill-sakura" />
      <path d="M0 0 H400 V40 Q350 70 300 40 Q250 70 200 40 Q150 70 100 40 Q50 70 0 40Z" className="fill-primary" />
      {[30, 340].map((x) => (
        <g key={x}>
          <rect x={x - 18} y="70" width="36" height="46" rx="14" className="fill-primary" />
          <text x={x} y="100" textAnchor="middle" className="font-jp fill-card" fontSize="14">市</text>
        </g>
      ))}
      <rect y="225" width="400" height="75" className="fill-card" />
      {[50, 110, 290, 350].map((x, i) => (
        <circle key={x} cx={x} cy="222" r="18" className={i % 2 ? "fill-matcha" : "fill-destructive"} />
      ))}
    </g>
  );
}

export function Character({ scene, speaking, look, backdrop }: { scene?: SceneName; speaking: boolean; look?: Look; backdrop?: ReactNode }) {
  const l = look ?? LOOK[scene ?? "station"];
  return (
    <svg viewBox="0 0 400 300" className="block h-auto w-full" role="img" aria-label={`${l.name}, ${l.role}`}>
      {backdrop ?? <Backdrop scene={scene ?? "station"} />}
      <g className="animate-sway" style={{ transformOrigin: "200px 300px" }}>
        {/* body */}
        <path d="M110 300 Q120 205 200 200 Q280 205 290 300Z" className={`${l.outfit} stroke-foreground`} strokeWidth="3" />
        <rect x="185" y="175" width="30" height="32" className="fill-[oklch(0.85_0.06_60)]" />
        {/* head */}
        <circle cx="200" cy="140" r="58" className="fill-[oklch(0.88_0.06_60)] stroke-foreground" strokeWidth="3" />
        <path d="M142 135 Q150 80 200 80 Q250 80 258 135 Q240 105 200 108 Q160 105 142 135Z" className="fill-foreground" />
        {l.hat === "cap" && (
          <g>
            <path d="M145 100 Q200 55 255 100Z" className="fill-secondary stroke-foreground" strokeWidth="3" />
            <rect x="140" y="96" width="120" height="12" rx="6" className="fill-foreground" />
            <circle cx="200" cy="85" r="7" className="fill-accent" />
          </g>
        )}
        {l.hat === "chef" && (
          <g>
            <rect x="150" y="70" width="100" height="34" className="fill-card stroke-foreground" strokeWidth="3" />
            <circle cx="170" cy="62" r="22" className="fill-card stroke-foreground" strokeWidth="3" />
            <circle cx="230" cy="62" r="22" className="fill-card stroke-foreground" strokeWidth="3" />
            <circle cx="200" cy="52" r="24" className="fill-card stroke-foreground" strokeWidth="3" />
          </g>
        )}
        {l.hat === "band" && <rect x="142" y="104" width="116" height="14" rx="7" className="fill-card stroke-primary" strokeWidth="3" />}
        {/* eyes */}
        <g className="animate-blink" style={{ transformOrigin: "200px 140px" }}>
          <ellipse cx="180" cy="140" rx="6" ry="8" className="fill-foreground" />
          <ellipse cx="220" cy="140" rx="6" ry="8" className="fill-foreground" />
        </g>
        <circle cx="165" cy="160" r="8" className="fill-sakura" />
        <circle cx="235" cy="160" r="8" className="fill-sakura" />
        {/* mouth */}
        {speaking ? (
          <ellipse cx="200" cy="168" rx="11" ry="9" className="animate-talk fill-foreground" style={{ transformOrigin: "200px 168px" }} />
        ) : (
          <path d="M188 166 Q200 176 212 166" className="fill-none stroke-foreground" strokeWidth="3" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}
