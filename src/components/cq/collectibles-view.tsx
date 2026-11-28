import { useCity } from "./game-provider";
import { landmarksFor, useCollected, useLessonsDone } from "@/lib/landmarks";
import { LANDMARK_LESSONS } from "@/lib/landmark-lessons";
import { Link } from "@tanstack/react-router";
import { LandmarkArt } from "./landmark-icon";
import { cn } from "@/lib/utils";
import { cityOf } from "@/lib/trip";

export function CollectiblesView() {
  const cityId = useCity();
  const LANDMARKS = landmarksFor(cityId);
  const got = useCollected().filter((id) => LANDMARKS.some((l) => l.id === id));
  const lessonsDone = useLessonsDone();
  return (
    <div className="space-y-6">
      <section className="paper tape p-6">
        <p className="font-hand text-2xl text-secondary">{cityOf(cityId).name} landmark collection</p>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <h1 className="font-display text-4xl font-bold">Collectibles</h1>
          <span className="rounded-full bg-secondary px-4 py-1.5 font-bold text-secondary-foreground">
            {got.length} / {LANDMARKS.length}
          </span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(got.length / LANDMARKS.length) * 100}%` }} />
        </div>
        <p className="mt-3 text-muted-foreground">Find landmarks on the map and click them to add them to your collection.</p>
      </section>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {LANDMARKS.map((l) => {
          const has = got.includes(l.id);
          return (
            <div
              key={l.id}
              className={cn(
                "flex flex-col items-center rounded-2xl p-4 text-center transition-all",
                has ? "paper" : "border-2 border-dashed border-border bg-muted/50",
              )}
            >
              <div className={cn("grid size-28 place-items-center rounded-full", has ? "bg-accent/40" : "bg-muted")}>
                <svg viewBox="0 0 60 60" className={cn("size-20", has && "animate-pop")} aria-hidden>
                  <LandmarkArt id={l.id} collected={has} />
                </svg>
              </div>
              <p className="mt-3 font-display text-lg font-bold">{has ? l.name : "???"}</p>
              <p className="font-jp text-sm text-muted-foreground">{has ? l.jp : "???"}</p>
              <p className="mt-2 text-xs text-muted-foreground">{has ? l.fact : "Not collected yet"}</p>
              {LANDMARK_LESSONS[l.id] && (
                <Link to="/landmark/$id" params={{ id: l.id }} className="mt-3 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                  {lessonsDone.includes(l.id) ? "🎓 Lesson done · replay" : "💬 Conversation lesson"}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
