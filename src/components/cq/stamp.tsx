import { useCity } from "./game-provider";
import { SCENE_INFO, isSceneName } from "@/lib/cityquest";
import { cn } from "@/lib/utils";
import { CITY_CONFIG } from "@/lib/cities";
import { cityOf, isCityId } from "@/lib/trip";

export function Stamp({ scene, city, className, animate }: { scene: string; city?: string; className?: string; animate?: boolean }) {
  const info = isSceneName(scene) ? SCENE_INFO[scene] : null;
  const shown = useCity();
  const cityId = city && isCityId(city) ? city : shown;
  const word = isSceneName(scene) ? CITY_CONFIG[cityId].scenes[scene].local : "◎";
  return (
    <div
      className={cn(
        "grid size-24 shrink-0 -rotate-10 place-items-center rounded-full border-4 border-double border-primary text-primary",
        animate && "animate-stamp",
        className,
      )}
      aria-label={`${info?.title ?? scene} stamp`}
    >
      <div className="text-center leading-none">
        <div className={`font-jp font-bold ${word.length > 3 ? "text-sm" : "text-2xl"}`}>{word}</div>
        <div className="mt-1 text-[10px] font-extrabold tracking-widest uppercase">{scene}</div>
        <div className="text-[9px] font-bold tracking-wider">{cityOf(cityId).name.toUpperCase()}</div>
      </div>
    </div>
  );
}
