import { LANDMARKS, type LandmarkId } from "@/lib/landmarks";

/** 60x60 artwork. When not collected, every shape renders as a flat silhouette. */
export function LandmarkArt({ id, collected }: { id: LandmarkId; collected: boolean }) {
  const c = (cls: string) => (collected ? cls : "fill-foreground/25");
  const sw = collected ? 1.5 : 0;
  const st = "stroke-foreground";
  const art = LANDMARKS.find((l) => l.id === id)?.art ?? "tower";
  switch (art) {
    case "tower":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M30 2 L40 58 H20Z" className={c("fill-primary")} />
          <rect x="22" y="38" width="16" height="4" className={c("fill-card")} />
          <rect x="26" y="20" width="8" height="3" className={c("fill-card")} />
        </g>
      );
    case "skytree":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M28 4 H32 L36 58 H24Z" className={c("fill-water")} />
          <rect x="23" y="22" width="14" height="5" rx="2" className={c("fill-secondary")} />
          <rect x="25" y="34" width="10" height="4" rx="2" className={c("fill-secondary")} />
        </g>
      );
    case "mountain":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M2 58 L24 14 H36 L58 58Z" className={c("fill-secondary")} />
          <path d="M24 14 H36 L42 26 L36 23 L30 28 L24 23 L18 26Z" className={c("fill-card")} />
        </g>
      );
    case "temple":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M4 22 Q30 6 56 22Z" className={c("fill-foreground")} />
          <rect x="12" y="22" width="36" height="6" className={c("fill-primary")} />
          <path d="M8 34 Q30 24 52 34Z" className={c("fill-foreground")} />
          <rect x="14" y="34" width="32" height="24" className={c("fill-primary")} />
          <ellipse cx="30" cy="46" rx="6" ry="9" className={c("fill-destructive")} />
        </g>
      );
    case "torii":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M4 12 Q30 6 56 12 V18 H4Z" className={c("fill-muted-foreground")} />
          <rect x="8" y="22" width="44" height="5" className={c("fill-muted-foreground")} />
          <rect x="13" y="16" width="6" height="42" className={c("fill-muted-foreground")} />
          <rect x="41" y="16" width="6" height="42" className={c("fill-muted-foreground")} />
        </g>
      );
    case "crossing":
      return (
        <g strokeWidth={sw} className={st}>
          <rect x="4" y="10" width="14" height="48" className={c("fill-secondary")} />
          <rect x="42" y="16" width="14" height="42" className={c("fill-secondary")} />
          <rect x="7" y="14" width="8" height="6" className={c("fill-accent")} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={20 + i * 4.4} y="44" width="2.4" height="14" className={c("fill-card")} />
          ))}
          <circle cx="30" cy="30" r="5" className={c("fill-foreground")} />
          <rect x="27" y="35" width="6" height="9" className={c("fill-foreground")} />
        </g>
      );
    case "bridge":
      return (
        <g strokeWidth={sw} className={st}>
          <rect x="16" y="10" width="5" height="48" className={c("fill-card")} />
          <rect x="39" y="10" width="5" height="48" className={c("fill-card")} />
          <path d="M0 40 Q18 10 18 10 Q30 34 42 10 Q42 10 60 40" className={collected ? "fill-none stroke-sakura" : "fill-none stroke-foreground/25"} strokeWidth="3" />
          <rect x="0" y="40" width="60" height="5" className={c("fill-muted-foreground")} />
        </g>
      );
    case "arch":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M8 58 V10 H52 V58 H38 V34 Q30 22 22 34 V58Z" className={c("fill-muted-foreground")} />
          <rect x="6" y="6" width="48" height="6" className={c("fill-secondary")} />
        </g>
      );
    case "cathedral":
      return (
        <g strokeWidth={sw} className={st}>
          <rect x="6" y="12" width="14" height="46" className={c("fill-muted-foreground")} />
          <rect x="40" y="12" width="14" height="46" className={c("fill-muted-foreground")} />
          <rect x="20" y="26" width="20" height="32" className={c("fill-secondary")} />
          <circle cx="30" cy="34" r="5" className={c("fill-sakura")} />
          <path d="M26 58 V48 Q30 42 34 48 V58Z" className={c("fill-foreground")} />
        </g>
      );
    case "pyramid":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M30 8 L56 58 H4Z" className={c("fill-water")} />
          <path d="M30 8 L30 58 M17 33 H43" className={collected ? "stroke-card" : "stroke-transparent"} strokeWidth="1.5" />
        </g>
      );
    case "statue":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M40 4 L44 6 L41 18 L37 17Z" className={c("fill-accent")} />
          <path d="M24 20 L40 18 L36 40 H24Z" className={c("fill-matcha")} />
          <circle cx="30" cy="16" r="5" className={c("fill-matcha")} />
          <rect x="20" y="40" width="20" height="18" className={c("fill-muted-foreground")} />
        </g>
      );
    case "skyscraper":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M29 2 H31 V12 H29Z" className={c("fill-foreground")} />
          <rect x="24" y="12" width="12" height="12" className={c("fill-muted-foreground")} />
          <rect x="20" y="24" width="20" height="34" className={c("fill-secondary")} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x="24" y={28 + i * 7} width="12" height="3" className={c("fill-accent")} />)}
        </g>
      );
    case "park":
      return (
        <g strokeWidth={sw} className={st}>
          <circle cx="20" cy="30" r="14" className={c("fill-matcha")} />
          <circle cx="40" cy="26" r="16" className={c("fill-matcha")} />
          <rect x="18" y="40" width="4" height="18" className={c("fill-secondary")} />
          <rect x="38" y="38" width="4" height="20" className={c("fill-secondary")} />
        </g>
      );
    case "palace":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M30 2 L36 22 H24Z" className={c("fill-accent")} />
          <path d="M10 30 L30 18 L50 30Z" className={c("fill-primary")} />
          <rect x="12" y="30" width="36" height="28" className={c("fill-card")} />
          <rect x="26" y="42" width="8" height="16" className={c("fill-secondary")} />
        </g>
      );
    case "stupa":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M30 2 Q36 30 46 58 H14 Q24 30 30 2Z" className={c("fill-sakura")} />
          {[20, 32, 44].map((y) => <rect key={y} x={30 - (y - 4) / 3.5} y={y} width={((y - 4) / 3.5) * 2} height="3" className={c("fill-accent")} />)}
        </g>
      );
  }
}
