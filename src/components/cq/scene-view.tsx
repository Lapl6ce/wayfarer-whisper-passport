import { SCENE_INFO, isSceneName, type GameState } from "@/lib/cityquest";
import { CultureCard, PhraseList, TrapCard } from "./info-cards";
import { Stamp } from "./stamp";
import { useGame } from "./game-provider";
import { Character, characterName } from "./character";
import { MicButton } from "./mic-button";

export function SceneView({ state }: { state: GameState }) {
  const { speaking, isMock, dispatchMock } = useGame();
  if (!isSceneName(state.scene)) return null;
  const scene = state.scene;
  const info = SCENE_INFO[scene];
  const who = characterName(scene);
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="paper tape relative overflow-hidden">
        <div className="flex items-baseline gap-3 px-5 pt-5">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{info.emoji} {info.title}</h1>
          <span className="font-hand text-xl text-secondary">{info.place}</span>
        </div>
        <div className="relative mx-5 mt-3 overflow-hidden rounded-xl border-4 border-foreground">
          <Character scene={scene} speaking={speaking} />
          <div className="absolute top-3 left-3 rounded-full bg-card/90 px-3 py-1 text-sm font-bold">
            {who.name} · <span className="text-muted-foreground">{who.role}</span>
          </div>
          {state.completed && (
            <div className="absolute top-3 right-3 rounded-full bg-card p-1">
              <Stamp scene={scene} animate className="size-20" />
            </div>
          )}
          {/* subtitles */}
          <div className="absolute inset-x-0 bottom-0 bg-foreground/80 px-4 py-3 text-center text-background">
            <p className="font-jp text-xl leading-snug sm:text-2xl" lang={state.replyLang}>
              {state.reply || "…"}
            </p>
            {state.translation && <p className="mt-1 text-sm italic opacity-85">{state.translation}</p>}
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <MicButton lang={state.replyLang} onHeard={() => isMock && dispatchMock({ type: "respond" })} />
          <div className="min-w-0 space-y-3">
            <div>
              <div className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">You said</div>
              <p className="font-hand text-2xl">{state.lastUtterance || "Your turn — tap the mic and answer."}</p>
            </div>
            {state.hint && (
              <div className="rounded-lg bg-accent p-3 text-accent-foreground">
                <span className="text-xs font-extrabold tracking-wider uppercase">💡 Hint </span>
                {state.hint}
              </div>
            )}
          </div>
        </div>

        {(state.culture || state.trapAlert) && (
          <div className="space-y-4 border-t border-dashed border-border p-5">
            {state.culture && (
              <div>
                <h2 className="mb-2 font-display text-xl font-bold">Culture note</h2>
                <CultureCard culture={state.culture} />
              </div>
            )}
            {state.trapAlert && <TrapCard trap={state.trapAlert} />}
          </div>
        )}
      </section>

      <aside className="paper h-fit p-5">
        <h2 className="mb-3 font-display text-xl font-bold">Useful phrases</h2>
        <PhraseList phrases={state.phrases} />
        <p className="mt-4 text-xs text-muted-foreground">Stuck? Say "hint", "repeat" or "slower".</p>
      </aside>
    </div>
  );
}
