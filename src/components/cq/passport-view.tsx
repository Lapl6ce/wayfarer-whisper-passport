import { useCity } from "./game-provider";
import { SCENES, SCENE_INFO, sceneLabel, type GameState } from "@/lib/cityquest";
import { CultureCard, PhraseList, TrapCard } from "./info-cards";
import { Stamp } from "./stamp";
import { CITY_CONFIG } from "@/lib/cities";
import { cityOf, isCityId } from "@/lib/trip";

function PageNo({ n }: { n: number }) {
  return <div className="mt-4 text-center text-xs tracking-widest text-muted-foreground">— {n} —</div>;
}

export function PassportView({ state }: { state: GameState }) {
  const cityId = useCity();
  const count = state.stamps.filter((st) => st.city === cityId).length;
  const city = cityOf(cityId);
  const local = CITY_CONFIG[cityId].scenes;
  return (
    <div className="space-y-8">
      {/* Booklet spread: cover + identity page */}
      <section className="grid overflow-hidden rounded-2xl shadow-paper md:grid-cols-2">
        <div className="flex flex-col items-center justify-center gap-4 bg-passport p-10 text-center text-gold">
          <p className="text-xs font-extrabold tracking-[0.4em] uppercase">Traveller's</p>
          <div className="grid size-28 place-items-center rounded-full border-4 border-double border-gold">
            <span className={`font-jp ${city.emblem.length > 1 ? "text-3xl" : "text-5xl"}`}>{city.emblem}</span>
          </div>
          <h1 className="font-display text-5xl font-black tracking-wide">PASSPORT</h1>
          <p className="font-jp text-lg">{city.passportWord} · CityQuest {city.name}</p>
          <div className="mt-2 h-px w-40 bg-gold/60" />
          <p className="text-sm text-gold/80">{count} of 3 stops stamped</p>
        </div>
        <div className="guilloche p-6 sm:p-8">
          <p className="text-xs font-extrabold tracking-widest text-secondary uppercase">Identity page</p>
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-5">
            <div className="grid h-36 w-28 place-items-center rounded-md border-2 border-border bg-muted text-5xl" aria-hidden>🧳</div>
            <dl className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {[
                ["Name", "Traveller"],
                ["Nationality", "Canadian 🍁"],
                ["Destination", `${city.name}, ${city.country} ${city.flag}`],
                ["Language", city.language],
                ["Session", state.sessionId || "—"],
                ["Stamps", `${count} / 3`],
                ["Status", count === 3 ? "Ready to travel ✓" : "In training"],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[10px] font-extrabold tracking-widest text-muted-foreground uppercase">{k}</dt>
                  <dd className="truncate font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-6 overflow-hidden font-mono text-xs tracking-[0.2em] break-all text-muted-foreground">
            P&lt;CANTRAVELLER&lt;&lt;CITYQUEST&lt;{city.name.toUpperCase().replace(" ", "<")}&lt;&lt;&lt;&lt;&lt;&lt;
          </p>
        </div>
      </section>

      {/* Visa / stamp page */}
      <section className="guilloche rounded-2xl p-6 shadow-paper sm:p-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold">Visas & entries</h2>
          <span className="font-jp text-muted-foreground">{city.visaWord}</span>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {SCENES.map((s, i) => {
            const has = state.stamps.some((st) => st.city === cityId && st.scene === s);
            return (
              <div key={s} className="grid place-items-center rounded-xl border-2 border-dashed border-border p-5">
                {has ? (
                  <Stamp scene={s} city={cityId} className={i % 2 ? "rotate-6 size-28" : "size-28"} />
                ) : (
                  <div className="grid size-28 place-items-center rounded-full text-center text-sm text-muted-foreground">
                    <div>
                      <div className="text-3xl opacity-40">{local[s].emoji}</div>
                      Not yet visited
                    </div>
                  </div>
                )}
                <p className="mt-3 font-bold">{SCENE_INFO[s].title}</p>
                <p className="text-xs text-muted-foreground">{local[s].place}</p>
              </div>
            );
          })}
        </div>
        <PageNo n={2} />
      </section>

      {state.passport.length === 0 ? (
        <p className="guilloche rounded-2xl p-8 text-center font-hand text-2xl text-muted-foreground shadow-paper">
          Finish a stop to fill your first page.
        </p>
      ) : (
        state.passport.map((p, i) => (
          <article key={`${p.city}-${p.scene}-${i}`} className="guilloche relative rounded-2xl p-6 shadow-paper sm:p-8">
            <div className="absolute top-5 right-5 hidden sm:block">
              <Stamp scene={p.scene} city={p.city} className="size-20 opacity-80" />
            </div>
            <p className="text-xs font-extrabold tracking-widest text-secondary uppercase">Travel notes · {isCityId(p.city) ? `${cityOf(p.city).flag} ${cityOf(p.city).name}` : p.city}</p>
            <h2 className="font-display text-3xl font-bold">{sceneLabel(p.scene)}</h2>
            <div className="mt-6 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
              <div className="rounded-xl bg-card p-4 shadow-paper">
                <h3 className="mb-2 text-xs font-extrabold tracking-widest text-muted-foreground uppercase">Phrases learned</h3>
                <PhraseList phrases={p.phrases} />
              </div>
              <div className="space-y-4">
                {p.culture && <CultureCard culture={p.culture} />}
                {p.trapAlert && <TrapCard trap={p.trapAlert} />}
              </div>
            </div>
            <PageNo n={i + 3} />
          </article>
        ))
      )}
    </div>
  );
}
