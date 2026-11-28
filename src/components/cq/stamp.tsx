import { SCENE_INFO, isSceneName } from "@/lib/cityquest";
import { cn } from "@/lib/utils";

export function Stamp({ scene, className, animate }: { scene: string; className?: string; animate?: boolean }) {
  const info = isSceneName(scene) ? SCENE_INFO[scene] : null;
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
        <div className="font-jp text-2xl font-bold">{info?.jp ?? "◎"}</div>
        <div className="mt-1 text-[10px] font-extrabold tracking-widest uppercase">{scene}</div>
        <div className="text-[9px] font-bold tracking-wider">TOKYO</div>
      </div>
    </div>
  );
}
