import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LANDMARKS, collect, markLessonDone } from "@/lib/landmarks";
import type { LandmarkLesson } from "@/lib/landmark-lessons";
import { Character } from "./character";
import { CultureCard, PhraseList } from "./info-cards";
import { LandmarkArt } from "./landmark-icon";
import { MicButton } from "./mic-button";

function useSpeaker(lang: string) {
  const [speaking, setSpeaking] = useState(false);
  const say = useCallback((text: string, rate = 1) => {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.replace("_", "-") === lang)
      ?? voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (voice) u.voice = voice;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, [lang]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  return { speaking, say };
}

export function LandmarkLessonView({ lesson }: { lesson: LandmarkLesson }) {
  const lm = LANDMARKS.find((l) => l.id === lesson.id);
  const [mode, setMode] = useState<"learn" | "test">("learn");
  const [step, setStep] = useState(0);
  const [heard, setHeard] = useState("");
  const [showHint, setShowHint] = useState(false);
  const { speaking, say } = useSpeaker(lesson.lang);
  const done = step >= lesson.steps.length;
  const cur = lesson.steps[step];
  const line = cur ? { npc: cur.npc, npcEn: cur.npcEn } : lesson.finale;
  const started = useRef(false);

  useEffect(() => {
    collect(lesson.id);
  }, [lesson.id]);

  useEffect(() => {
    if (mode !== "test" || !started.current) return;
    say(line.npc);
  }, [mode, step, line.npc, say]);

  useEffect(() => {
    if (done) markLessonDone(lesson.id);
  }, [done, lesson.id]);

  if (!lm) return null;

  const startTest = () => {
    started.current = true;
    setStep(0);
    setHeard("");
    setMode("test");
  };

  const backdrop = (
    <g>
      <rect width="400" height="300" className={lesson.sky} />
      <svg x="210" y="20" width="200" height="200" viewBox="0 0 60 60">
        <LandmarkArt id={lesson.id} collected />
      </svg>
      <rect y="230" width="400" height="70" className="fill-land" />
    </g>
  );

  return (
    <div>
      <Link to="/" className="mb-3 inline-block font-bold text-secondary hover:underline">← Back to map</Link>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="paper tape relative overflow-hidden">
          <div className="px-5 pt-5">
            <p className="text-xs font-extrabold tracking-widest text-secondary uppercase">Landmark lesson</p>
            <h1 className="font-display text-3xl font-bold">{lm.name} <span className="font-jp text-xl text-muted-foreground">{lm.jp}</span></h1>
            <p className="mt-1 text-muted-foreground">🎯 {lesson.goal}</p>
          </div>

          <div className="mx-5 mt-3 flex gap-2 rounded-full bg-muted p-1 text-sm font-bold" role="tablist" aria-label="Mode">
            <button role="tab" aria-selected={mode === "learn"} onClick={() => setMode("learn")} className={`flex-1 rounded-full px-3 py-1.5 ${mode === "learn" ? "bg-card shadow-paper" : "text-muted-foreground"}`}>1 · Learn</button>
            <button role="tab" aria-selected={mode === "test"} onClick={startTest} className={`flex-1 rounded-full px-3 py-1.5 ${mode === "test" ? "bg-card shadow-paper" : "text-muted-foreground"}`}>2 · Test</button>
          </div>

          {mode === "learn" ? (
            <div className="space-y-4 p-5">
              <p className="text-muted-foreground">Here is how the conversation goes. Tap Listen on each line, say your part out loud, then take the test.</p>
              <ol className="space-y-3">
                {lesson.steps.map((s, i) => (
                  <li key={i} className="space-y-2">
                    <div className="rounded-2xl rounded-tl-sm bg-secondary p-3 text-secondary-foreground">
                      <p className="font-jp text-lg" lang={lesson.lang}>{s.npc}</p>
                      <p className="text-sm italic opacity-85">{s.npcEn}</p>
                      <Button size="sm" variant="secondary" className="mt-2 bg-card text-foreground" onClick={() => say(s.npc, 0.85)}>🔊 Listen</Button>
                    </div>
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-accent p-3 text-accent-foreground">
                      <p className="font-jp text-lg" lang={lesson.lang}>{s.you}</p>
                      <p className="text-sm italic">{s.youRomaji} — {s.youEn}</p>
                      <Button size="sm" variant="outline" className="mt-2" onClick={() => say(s.you, 0.8)}>🔊 Listen</Button>
                    </div>
                  </li>
                ))}
              </ol>
              <Button onClick={startTest} className="w-full rounded-full font-bold">I'm ready — start the test →</Button>
            </div>
          ) : (
            <>
              <div className="relative mx-5 mt-4 overflow-hidden rounded-xl border-4 border-foreground">
                <div className="flex items-center justify-between gap-3 bg-card px-3 py-2 text-sm font-bold">
                  <span className="min-w-0">{lesson.person.name} · <span className="text-muted-foreground">{lesson.person.role}</span></span>
                  <span className="shrink-0">{Math.min(step, lesson.steps.length)} / {lesson.steps.length}</span>
                </div>
                <Character speaking={speaking} look={{ ...lesson.person, bg: lesson.sky }} backdrop={backdrop} />
                <div className="absolute inset-x-0 bottom-0 bg-foreground/80 px-4 py-3 text-center text-background">
                  <p className="font-jp text-xl sm:text-2xl" lang={lesson.lang}>{line.npc}</p>
                  {done && <p className="mt-1 text-sm italic opacity-85">{line.npcEn}</p>}
                </div>
              </div>

              {!done ? (
                <div className="grid gap-4 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
                  <MicButton
                    lang={lesson.lang}
                    alwaysAdvance
                    onHeard={(t) => {
                      setHeard(t);
                      setShowHint(false);
                      setStep((s) => s + 1);
                    }}
                  />
                  <div className="min-w-0 space-y-2">
                    <div className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">You said</div>
                    <p className="font-hand text-2xl">{heard || "Your turn — tap the mic and answer."}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => say(line.npc)}>Repeat</Button>
                      <Button size="sm" variant="outline" onClick={() => say(line.npc, 0.75)}>Slower</Button>
                      <Button size="sm" variant="outline" onClick={() => setShowHint(true)}>💡 Hint</Button>
                    </div>
                    {showHint && cur && (
                      <p className="rounded-lg bg-accent p-3 text-accent-foreground">
                        Try: <span className="font-jp">{cur.you}</span> ({cur.youRomaji})
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4 p-5">
                  <div className="flex items-center gap-4 rounded-xl bg-matcha/30 p-4">
                    <svg viewBox="0 0 60 60" className="animate-pop size-16" aria-hidden><LandmarkArt id={lesson.id} collected /></svg>
                    <div>
                      <p className="font-display text-xl font-bold">Lesson complete! 🎉</p>
                      <p className="text-sm">{lm.name} is in your collection with a lesson badge.</p>
                    </div>
                  </div>
                  <h2 className="font-display text-xl font-bold">Culture note</h2>
                  <CultureCard culture={lesson.culture} />
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={startTest}>Try again</Button>
                    <Button asChild><Link to="/collection">See collection</Link></Button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
        <aside className="paper h-fit p-5">
          {mode === "learn" ? (
            <>
              <h2 className="mb-3 font-display text-xl font-bold">Useful phrases</h2>
              <PhraseList phrases={lesson.phrases} />
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Phrases are hidden during the test. Tap 💡 Hint if you get stuck.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
