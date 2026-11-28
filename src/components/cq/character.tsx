import type { ReactNode } from "react";
import type { SceneName } from "@/lib/cityquest";
import type { CityId } from "@/lib/trip";
import { sceneArt, type Look } from "@/lib/city-scene-art";
import { SignLabel } from "./sign-label";

export type { Look } from "@/lib/city-scene-art";

export function characterName(s: SceneName, city: CityId = "tokyo") {
  return sceneArt(city, s).person;
}

function Backdrop({ scene, city }: { scene: SceneName; city: CityId }) {
  const art = sceneArt(city, scene);
  if (scene === "station")
    return (
      <g>
        <rect width="400" height="300" className={art.person.bg} />
        {city === "paris" && [40, 120, 280, 360].map((x) => <path key={x} d={`M${x - 22} 185 V110 Q${x} 70 ${x + 22} 110 V185Z`} className="fill-water stroke-secondary" strokeWidth="4" />)}
        {city === "nyc" && <g className="stroke-gold fill-none" strokeWidth="5"><path d="M30 185 V115 Q200 -15 370 115 V185" /><path d="M55 180 V120 Q200 15 345 120 V180" /></g>}
        {city === "mexico" && <g className="stroke-primary" strokeWidth="8"><path d="M0 135 H400 M30 135 V195 M370 135 V195" /></g>}
        <rect y="200" width="400" height="100" className="fill-muted" />
        <rect x="20" y="40" width="160" height="40" rx="6" className="fill-secondary" />
        <SignLabel x={26} y={44} width={148} height={32} className="text-card font-jp text-[18px]">{art.sign}</SignLabel>
        <rect x="250" y="30" width="120" height="50" rx="6" className="fill-foreground" />
        <SignLabel x={256} y={35} width={108} height={20} className="text-accent text-[13px]">{art.detail}</SignLabel>
        <SignLabel x={256} y={56} width={108} height={20} className="text-matcha text-[11px]">{art.menu}</SignLabel>
        <rect y="190" width="400" height="10" className="fill-accent" />
      </g>
    );
  if (scene === "restaurant")
    return (
      <g>
        <rect width="400" height="300" className={art.person.bg} />
        {city === "tokyo" && [40, 120, 200, 280, 360].map((x) => (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2="22" className="stroke-foreground" />
            <ellipse cx={x} cy="40" rx="16" ry="22" className="fill-primary" />
          </g>
        ))}
        {city === "paris" && <g><path d="M265 20 H375 V185 H265Z" className="fill-card stroke-secondary" strokeWidth="5" /><path d="M320 20 V185 M265 90 H375" className="stroke-secondary" strokeWidth="4" /><path d="M278 185 V125 H300 V185 M335 185 V105 H360 V185" className="fill-muted" /></g>}
        {city === "nyc" && <g><rect x="270" y="100" width="105" height="90" rx="10" className="fill-primary stroke-card" strokeWidth="4" /><path d="M280 115 H365 M280 135 H365 M280 155 H365" className="stroke-card" strokeWidth="3" /><rect x="265" y="185" width="115" height="12" className="fill-secondary" /></g>}
        {city === "mexico" && <g>{[30, 80, 130, 280, 330, 380].map((x, i) => <path key={x} d={`M${x - 18} 24 H${x + 18} L${x} 55Z`} className={i % 2 ? "fill-matcha" : "fill-primary"} />)}<path d="M280 175 L305 85 H330 L355 175Z" className="fill-primary stroke-foreground" strokeWidth="3" /><path d="M290 110 H345 M285 130 H350 M280 150 H355" className="stroke-accent" strokeWidth="4" /></g>}
        <rect x="15" y="90" width="120" height="85" rx="4" className="fill-card stroke-border" />
        <SignLabel x={23} y={98} width={104} height={26} className="font-jp text-foreground text-[16px]">{art.sign}</SignLabel>
        <SignLabel x={23} y={127} width={104} height={23} className="text-primary text-[12px]">{art.menu}</SignLabel>
        <SignLabel x={23} y={151} width={104} height={19} className="text-secondary text-[10px]">{art.detail}</SignLabel>
        <rect y="230" width="400" height="70" className="fill-foreground" />
      </g>
    );
  return (
    <g>
      <rect width="400" height="300" className={art.person.bg} />
      {city === "nyc" && [85, 145, 205].map((y) => <path key={y} d={`M0 ${y} H400 M40 ${y} V${y + 30} M360 ${y} V${y + 30}`} className="stroke-border" strokeWidth="3" />)}
      <path d="M0 0 H400 V40 Q350 70 300 40 Q250 70 200 40 Q150 70 100 40 Q50 70 0 40Z" className="fill-primary" />
      <SignLabel x={20} y={5} width={360} height={32} className="text-card font-jp text-[18px]">{art.sign}</SignLabel>
      {[30, 340].map((x) => (
        <g key={x}>
          {city === "tokyo" ? <><rect x={x - 18} y="70" width="36" height="46" rx="14" className="fill-primary" /><SignLabel x={x - 12} y={80} width={24} height={26} className="font-jp text-card text-[14px]">市</SignLabel></> : <>
            <rect x={x === 30 ? 8 : 288} y="85" width="104" height="85" rx="4" className="fill-card stroke-border" />
            <SignLabel x={x === 30 ? 16 : 296} y={96} width={88} height={32} className="text-secondary text-[12px]">{art.menu}</SignLabel>
            <SignLabel x={x === 30 ? 16 : 296} y={133} width={88} height={27} className="text-primary text-[11px]">{art.detail}</SignLabel>
          </>}
        </g>
      ))}
      <rect y="225" width="400" height="75" className="fill-card" />
      {[50, 110, 290, 350].map((x, i) => (
        city === "paris" ? <path key={x} d={`M${x - 18} 238 L${x - 12} 210 L${x + 18} 238Z`} className="fill-gold stroke-border" /> : city === "mexico" ? <path key={x} d={`M${x - 12} 205 Q${x + 25} 230 ${x - 15} 242 Q${x} 224 ${x - 12} 205Z`} className={i % 2 ? "fill-matcha" : "fill-primary"} /> : <circle key={x} cx={x} cy="222" r="18" className={i % 2 ? "fill-matcha" : "fill-destructive"} />
      ))}
    </g>
  );
}

export function Character({ scene, city = "tokyo", speaking, look, backdrop }: { scene?: SceneName; city?: CityId; speaking: boolean; look?: Look; backdrop?: ReactNode }) {
  const l = look ?? characterName(scene ?? "station", city);
  return (
    <svg viewBox="0 0 400 300" className="block h-auto w-full" role="img" aria-label={`${l.name}, ${l.role}`}>
      {backdrop ?? <Backdrop scene={scene ?? "station"} city={city} />}
      <g className="animate-sway" style={{ transformOrigin: "200px 300px" }}>
        {/* body */}
        <path d="M110 300 Q120 205 200 200 Q280 205 290 300Z" className={`${l.outfit} stroke-foreground`} strokeWidth="3" />
        <rect x="185" y="175" width="30" height="32" className="fill-character-skin" />
        {/* head */}
        <circle cx="200" cy="140" r="58" className="fill-character-skin stroke-foreground" strokeWidth="3" />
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
