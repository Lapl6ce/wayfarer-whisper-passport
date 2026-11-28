import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CITIES, type CityId, type TripSetup } from "@/lib/trip";

const LENGTHS = [3, 5, 7, 14];
const UNTIL = [7, 14, 30, 60];
const MINUTES = [5, 10, 20, 30];

function Choice({ label, options, value, onChange, unit }: { label: string; options: number[]; value: number; onChange: (n: number) => void; unit: string }) {
  return (
    <fieldset className="mt-6">
      <legend className="font-display text-lg font-bold">{label}</legend>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
            className={`rounded-full border-2 px-4 py-1.5 font-bold transition-colors ${value === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"}`}>
            {o} {unit}
          </button>
        ))}
        <label className="flex items-center gap-1 text-sm text-muted-foreground">
          or
          <input type="number" min={1} max={365} value={value} aria-label={`${label} (custom)`}
            onChange={(e) => onChange(Math.max(1, Math.min(365, Number(e.target.value) || 1)))}
            className="w-20 rounded-md border-2 border-border bg-card px-2 py-1 text-foreground" />
          {unit}
        </label>
      </div>
    </fieldset>
  );
}

export function TripSetupView({ initial, onDone }: { initial: TripSetup | null; onDone: (t: TripSetup) => void }) {
  const [city, setCity] = useState<CityId | null>(initial?.city ?? null);
  const [tripDays, setTripDays] = useState(initial?.tripDays ?? 7);
  const [daysUntil, setDaysUntil] = useState(initial?.daysUntil ?? 30);
  const [minutesPerDay, setMinutes] = useState(initial?.minutesPerDay ?? 10);
  const total = daysUntil * minutesPerDay;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="paper p-6 sm:p-10">
        <p className="font-hand text-2xl text-secondary">Before we start…</p>
        <h1 className="font-display text-3xl font-black sm:text-4xl">Plan your trip</h1>

        <fieldset className="mt-6">
          <legend className="font-display text-lg font-bold">Where are you going?</legend>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CITIES.map((c) => (
              <button key={c.id} type="button" aria-pressed={city === c.id} onClick={() => setCity(c.id)}
                className={`rounded-xl border-2 p-4 text-left transition-all hover:-translate-y-0.5 ${city === c.id ? "border-primary bg-primary/10 shadow-paper" : "border-border bg-card"}`}>
                <span className="text-3xl" aria-hidden>{c.flag}</span>
                <span className="mt-1 block font-display text-lg font-bold">{c.name}</span>
                <span className="block text-xs text-muted-foreground">{c.language} · “{c.hello}”</span>
              </button>
            ))}
          </div>
        </fieldset>

        <Choice label="How long is your trip?" options={LENGTHS} value={tripDays} onChange={setTripDays} unit="days" />
        <Choice label="How many days until you leave?" options={UNTIL} value={daysUntil} onChange={setDaysUntil} unit="days" />
        <Choice label="How much time can you practise each day?" options={MINUTES} value={minutesPerDay} onChange={setMinutes} unit="min" />

        <p className="mt-6 rounded-lg bg-muted px-4 py-3 text-sm">
          That's about <strong>{Math.round(total / 60 * 10) / 10} hours</strong> of practice before your {tripDays}-day trip.
        </p>
        <Button className="mt-6 w-full rounded-full text-lg font-bold" size="lg" disabled={!city}
          onClick={() => city && onDone({ city, tripDays, daysUntil, minutesPerDay })}>
          {city ? "Start my journal →" : "Pick a city to continue"}
        </Button>
      </div>
    </div>
  );
}
