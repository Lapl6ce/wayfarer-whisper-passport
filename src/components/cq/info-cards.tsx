import type { Culture, Phrase, TrapAlert } from "@/lib/cityquest";

export function PhraseList({ phrases }: { phrases: Phrase[] }) {
  if (phrases.length === 0) return <p className="text-sm text-muted-foreground">No phrases yet.</p>;
  return (
    <ul className="space-y-3">
      {phrases.map((p, i) => (
        <li key={i} className="border-b border-dashed border-border pb-2 last:border-0">
          <div className="font-jp text-lg font-bold">{p.text}</div>
          <div className="text-sm italic text-secondary">{p.pronunciation}</div>
          <div className="text-sm text-muted-foreground">{p.meaning}</div>
        </li>
      ))}
    </ul>
  );
}

export function CultureCard({ culture }: { culture: Culture }) {
  const rows = [
    { label: "At home", icon: "🍁", text: culture.home },
    { label: "Here", icon: "🗾", text: culture.here },
    { label: "What to do", icon: "✅", text: culture.action },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {rows.map((r) => (
        <div key={r.label} className="rounded-lg bg-muted p-3">
          <div className="text-xs font-extrabold tracking-wider text-secondary uppercase">
            {r.icon} {r.label}
          </div>
          <p className="mt-1 text-sm">{r.text}</p>
        </div>
      ))}
    </div>
  );
}

export function TrapCard({ trap }: { trap: TrapAlert }) {
  return (
    <div role="alert" className="rounded-lg border-2 border-destructive bg-card p-4">
      <div className="font-display text-lg font-bold text-destructive">⚠️ Trap alert: {trap.title}</div>
      <p className="mt-1 text-sm">{trap.advice}</p>
      <p className="mt-2 text-xs text-muted-foreground">
        Source:{" "}
        <a href={trap.sourceUrl} target="_blank" rel="noreferrer" className="underline break-all">
          {trap.sourceUrl}
        </a>
        {trap.sourceDate && <> · {trap.sourceDate}</>}
      </p>
    </div>
  );
}
