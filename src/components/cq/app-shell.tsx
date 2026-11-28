import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { cityOf, loadTrip, saveTrip, type TripSetup } from "@/lib/trip";
import { TripSetupView } from "./trip-setup";
import { Button } from "@/components/ui/button";
import { useGame } from "./game-provider";
import { MockControls } from "./mock-controls";

function SpeakingBars() {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="animate-bar h-4 w-1 rounded bg-primary" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { audioOn, speaking, startGame, speechSupported, error, state, isMock } = useGame();
  const navCls = "rounded-full px-4 py-1.5 font-bold transition-colors hover:bg-muted";
  const [trip, setTrip] = useState<TripSetup | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  useEffect(() => { setTrip(loadTrip()); setReady(true); }, []);
  if (!ready) return <div className="min-h-screen" />;
  if (!trip || editing)
    return <div className="min-h-screen"><TripSetupView initial={trip} onDone={(t) => { saveTrip(t); setTrip(t); setEditing(false); }} /></div>;
  const city = cityOf(trip.city);
  return (
    <div className="min-h-screen">
      <header className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:flex sm:justify-between">
        <Link to="/" className="min-w-0 font-display text-2xl font-black">
          City<span className="text-primary">Quest</span> <span className="font-hand text-xl font-normal text-secondary">{city.name}</span>
        </Link>
        <div className="flex items-center gap-2 sm:order-last">
          <button type="button" onClick={() => setEditing(true)} className="rounded-full bg-card px-3 py-1.5 text-sm font-bold shadow-paper hover:bg-muted" title="Change trip">
            {city.flag} {trip.tripDays}d · {trip.minutesPerDay} min/day
          </button>
          {audioOn ? (
            <span className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-sm font-bold shadow-paper" aria-live="polite">
              {speaking ? <><SpeakingBars /> Speaking</> : "🔈 Voice on"}
            </span>
          ) : (
            <Button onClick={startGame} disabled={!speechSupported} className="rounded-full font-bold">
              {speechSupported ? "▶ Start Game" : "Voice not supported"}
            </Button>
          )}
        </div>
        <nav className="col-span-2 flex gap-1 sm:col-span-1">
          <Link to="/" className={navCls} activeProps={{ className: "bg-card shadow-paper" }} activeOptions={{ exact: true }}>
            Journal
          </Link>
          <Link to="/passport" className={navCls} activeProps={{ className: "bg-card shadow-paper" }}>
            Passport {state && state.stamps.length > 0 && <span className="text-primary">· {state.stamps.length}</span>}
          </Link>
          <Link to="/collection" className={navCls} activeProps={{ className: "bg-card shadow-paper" }}>
            Collectibles
          </Link>
        </nav>
      </header>
      {error && (
        <div role="alert" className="mx-auto mb-4 max-w-6xl px-4">
          <div className="rounded-lg border-2 border-destructive bg-card px-4 py-2 text-sm">
            <strong className="text-destructive">Can't reach the game right now.</strong> Retrying every few seconds… ({error})
          </div>
        </div>
      )}
      {isMock && (
        <p className="mx-auto mb-2 max-w-6xl px-4 text-xs text-muted-foreground">Preview mode: showing sample data (no game server set).</p>
      )}
      <main className="mx-auto max-w-6xl px-4 pb-32">{children}</main>
      <MockControls />
    </div>
  );
}

export function StatusPanel({ loading, error }: { loading: boolean; error: string | null }) {
  return (
    <div className="paper grid min-h-[300px] place-items-center p-8 text-center">
      {loading ? (
        <div>
          <div className="mx-auto size-12 animate-spin rounded-full border-4 border-muted border-t-primary" />
          <p className="mt-4 font-hand text-2xl">Opening your journal…</p>
        </div>
      ) : (
        <div>
          <p className="font-display text-2xl font-bold">The journal couldn't load</p>
          <p className="mt-2 text-muted-foreground">{error ?? "Unknown problem"} — we'll keep trying.</p>
        </div>
      )}
    </div>
  );
}
