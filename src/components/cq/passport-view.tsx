import { SCENES, SCENE_INFO, sceneLabel, type GameState } from "@/lib/cityquest";
import { CultureCard, PhraseList, TrapCard } from "./info-cards";
import { Stamp } from "./stamp";

export function PassportView({ state }: { state: GameState }) {
  return (
    <div className="space-y-6">
      <section className="paper tape bg-secondary p-6 text-secondary-foreground">
        <p className="font-hand text-2xl opacity-80">Traveller from Canada 🍁</p>
        <h1 className="font-display text-4xl font-bold">Passport</h1>
        <div className="mt-5 flex flex-wrap gap-5">
          {SCENES.map((s) =>
            state.stamps.includes(s) ? (
              <div key={s} className="rounded-full bg-card p-1"><Stamp scene={s} /></div>
            ) : (
              <div key={s} className="grid size-24 place-items-center rounded-full border-2 border-dashed border-secondary-foreground/50 text-center text-xs opacity-70">
                {SCENE_INFO[s].emoji}<br />{SCENE_INFO[s].title}
              </div>
            ),
          )}
        </div>
      </section>
      {state.passport.length === 0 ? (
        <p className="paper p-6 text-center font-hand text-2xl text-muted-foreground">Finish a stop to collect your first page.</p>
      ) : (
        state.passport.map((p, i) => (
          <article key={`${p.scene}-${i}`} className="paper p-5 sm:p-6">
            <h2 className="font-display text-2xl font-bold">{sceneLabel(p.scene)}</h2>
            <div className="mt-4 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
              <PhraseList phrases={p.phrases} />
              <div className="space-y-4">
                {p.culture && <CultureCard culture={p.culture} />}
                {p.trapAlert && <TrapCard trap={p.trapAlert} />}
              </div>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
