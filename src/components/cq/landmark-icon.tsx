import type { LandmarkId } from "@/lib/landmarks";

/** 60x60 artwork. When not collected, every shape renders as a flat silhouette. */
export function LandmarkArt({ id, collected }: { id: LandmarkId; collected: boolean }) {
  const c = (cls: string) => (collected ? cls : "fill-foreground/25");
  const sw = collected ? 1.5 : 0;
  const st = "stroke-foreground";
  switch (id) {
    case "tokyo-tower":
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
    case "fuji":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M2 58 L24 14 H36 L58 58Z" className={c("fill-secondary")} />
          <path d="M24 14 H36 L42 26 L36 23 L30 28 L24 23 L18 26Z" className={c("fill-card")} />
        </g>
      );
    case "sensoji":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M4 22 Q30 6 56 22Z" className={c("fill-foreground")} />
          <rect x="12" y="22" width="36" height="6" className={c("fill-primary")} />
          <path d="M8 34 Q30 24 52 34Z" className={c("fill-foreground")} />
          <rect x="14" y="34" width="32" height="24" className={c("fill-primary")} />
          <ellipse cx="30" cy="46" rx="6" ry="9" className={c("fill-destructive")} />
        </g>
      );
    case "meiji":
      return (
        <g strokeWidth={sw} className={st}>
          <path d="M4 12 Q30 6 56 12 V18 H4Z" className={c("fill-muted-foreground")} />
          <rect x="8" y="22" width="44" height="5" className={c("fill-muted-foreground")} />
          <rect x="13" y="16" width="6" height="42" className={c("fill-muted-foreground")} />
          <rect x="41" y="16" width="6" height="42" className={c("fill-muted-foreground")} />
        </g>
      );
    case "shibuya":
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
    case "rainbow":
      return (
        <g strokeWidth={sw} className={st}>
          <rect x="16" y="10" width="5" height="48" className={c("fill-card")} />
          <rect x="39" y="10" width="5" height="48" className={c("fill-card")} />
          <path d="M0 40 Q18 10 18 10 Q30 34 42 10 Q42 10 60 40" className={collected ? "fill-none stroke-sakura" : "fill-none stroke-foreground/25"} strokeWidth="3" />
          <rect x="0" y="40" width="60" height="5" className={c("fill-muted-foreground")} />
        </g>
      );
  }
}
