import { SCENE_INFO, isSceneName, type GameState } from "@/lib/cityquest";
import { CultureCard, PhraseList, TrapCard } from "./info-cards";
import { Stamp } from "./stamp";
import { useGame } from "./game-provider";
import { Character, characterName } from "./character";
import { MicButton } from "./mic-button";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Phrase } from "@/lib/cityquest";
import { CITY_CONFIG } from "@/lib/cities";
import { useTrip } from "@/lib/trip";

function say(text: string, lang: string) {
  if (!("speechSynthesis" in window)) return;
  // Speak one option of "A/B" phrases and drop "…" placeholders so voices don't read symbols aloud.
  const clean = text.replace(/([^\s/]+)\/[^\s]+/g, "$1").replace(/[…~〜]/g, " ").trim();
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = lang;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find((x) => x.lang.replace("_", "-") === lang) ?? voices.find((x) => x.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  if (v) u.voice = v;
  u.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function LearnCards({ phrases, lang }: { phrases: Phrase[]; lang: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {phrases.map((p, i) => (
        <div key={i} className="rounded-xl border-2 border-border bg-card p-4">
          <div className="font-jp text-2xl font-bold" lang={lang}>{p.text}</div>
          <div className="italic text-secondary">{p.pronunciation}</div>
          <div className="text-sm text-muted-foreground">{p.meaning}</div>
          <Button size="sm" variant="outline" className="mt-2" onClick={() => say(p.text, lang)}>🔊 Listen</Button>
        </div>
      ))}
    </div>
  );
}

export function SceneView({ state }: { state: GameState }) {
  const { speaking, isMock, dispatchMock } = useGame();
  const cityId = useTrip()?.city ?? "tokyo";
  if (!isSceneName(state.scene)) return null;
  const scene = state.scene;
  const local = CITY_CONFIG[cityId].scenes[scene];
  const info = { ...SCENE_INFO[scene], place: local.place, jp: local.local, emoji: local.emoji };
  const who = characterName(scene);
  const [mode, setMode] = useState<"learn" | "test">("learn");
  const test = mode === "test";
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="paper tape relative overflow-hidden">
        <div className="flex items-baseline gap-3 px-5 pt-5">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{info.emoji} {info.title}</h1>
          <span className="font-hand text-xl text-secondary">{info.place}</span>
        </div>
        <div className="mx-5 mt-3 flex items-center gap-2 rounded-full bg-muted p-1 text-sm font-bold" role="tablist" aria-label="Mode">
          {(["learn", "test"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`flex-1 rounded-full px-3 py-1.5 transition-colors ${mode === m ? "bg-card shadow-paper" : "text-muted-foreground"}`}
            >
              {m === "learn" ? "1 · Learn" : "2 · Test"}
            </button>
          ))}
        </div>
        {!test && (
          <div className="mx-5 mt-4 space-y-3">
            <p className="text-muted-foreground">Learn the key phrases first. Tap Listen, say them out loud, then try the conversation.</p>
            <LearnCards phrases={state.phrases} lang={state.replyLang} />
            <Button onClick={() => setMode("test")} className="w-full rounded-full font-bold">I'm ready — start the test →</Button>
          </div>
        )}
        {test && (
          <p className="mx-5 mt-3 rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground">
            Test mode: no English subtitles or phrase list. Say "hint" if you need help.
          </p>
        )}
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
            {!test && state.translation && <p className="mt-1 text-sm italic opacity-85">{state.translation}</p>}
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
        {test ? (
          <p className="text-sm text-muted-foreground">Phrases are hidden during the test. Switch back to Learn to review them.</p>
        ) : (<>
        <h2 className="mb-3 font-display text-xl font-bold">Useful phrases</h2>
        <PhraseList phrases={state.phrases} />
        <p className="mt-4 text-xs text-muted-foreground">Stuck? Say "hint", "repeat" or "slower".</p>
        </>)}
      </aside>
    </div>
  );
}
