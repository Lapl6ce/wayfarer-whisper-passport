import { SCENE_INFO, isSceneName, type GameState } from "@/lib/cityquest";
import { CultureCard, PhraseList, TrapCard } from "./info-cards";
import { Stamp } from "./stamp";
import { useGame } from "./game-provider";

export function SceneView({ state }: { state: GameState }) {
  const { speaking } = useGame();
  const info = isSceneName(state.scene) ? SCENE_INFO[state.scene] : null;
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="paper tape relative p-5 sm:p-7">
        <p className="font-hand text-2xl text-secondary">{info?.place ?? "Tokyo"}</p>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          <span aria-hidden>{info?.emoji} </span>
          {info?.title ?? state.scene} <span className="font-jp text-2xl text-muted-foreground">{info?.jp}</span>
        </h1>
        {state.completed && (
          <div className="absolute top-4 right-4">
            <Stamp scene={state.scene} animate />
          </div>
        )}

        <div className="mt-6 rounded-2xl bg-secondary p-5 text-secondary-foreground">
          <div className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase opacity-80">
            They say {speaking && <span className="rounded-full bg-primary px-2 py-0.5 text-primary-foreground normal-case">🔊 speaking…</span>}
          </div>
          <p className="font-jp text-2xl leading-relaxed sm:text-3xl" lang={state.replyLang}>
            {state.reply || "…"}
          </p>
          {state.translation && <p className="mt-3 border-t border-secondary-foreground/30 pt-3 italic">{state.translation}</p>}
        </div>

        <div className="mt-4 rounded-2xl border-2 border-dashed border-border p-4">
          <div className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">🎙️ We heard</div>
          <p className="mt-1 font-hand text-2xl">{state.lastUtterance || "Waiting for you to speak…"}</p>
        </div>

        {state.hint && (
          <div className="mt-4 rotate-[-0.5deg] rounded-lg bg-accent p-4 text-accent-foreground">
            <div className="text-xs font-extrabold tracking-wider uppercase">💡 Hint</div>
            <p className="mt-1">{state.hint}</p>
          </div>
        )}

        {state.culture && (
          <div className="mt-6">
            <h2 className="mb-2 font-display text-xl font-bold">Culture note</h2>
            <CultureCard culture={state.culture} />
          </div>
        )}
        {state.trapAlert && (
          <div className="mt-4">
            <TrapCard trap={state.trapAlert} />
          </div>
        )}
      </section>

      <aside className="paper h-fit p-5">
        <h2 className="mb-3 font-display text-xl font-bold">Useful phrases</h2>
        <PhraseList phrases={state.phrases} />
        <p className="mt-4 text-xs text-muted-foreground">Say "hint", "repeat" or "slower" if you get stuck.</p>
      </aside>
    </div>
  );
}
