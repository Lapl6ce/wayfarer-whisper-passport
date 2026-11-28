import { SCENES } from "@/lib/cityquest";
import { Button } from "@/components/ui/button";
import { useGame } from "./game-provider";

export function MockControls() {
  const { isMock, dispatchMock, state } = useGame();
  if (!isMock) return null;
  const inScene = state?.scene !== "map";
  return (
    <div className="fixed right-4 bottom-4 z-50 w-64 rounded-xl border-2 border-dashed border-secondary bg-card p-3 text-sm shadow-paper">
      <div className="mb-2 font-extrabold text-secondary">Preview controls (mock only)</div>
      <div className="flex flex-wrap gap-1.5">
        <Button size="sm" variant="outline" onClick={() => dispatchMock({ type: "map" })}>Map</Button>
        {SCENES.map((s) => (
          <Button key={s} size="sm" variant="outline" onClick={() => dispatchMock({ type: "start", scene: s })}>{s}</Button>
        ))}
        <Button size="sm" variant="outline" disabled={!inScene} onClick={() => dispatchMock({ type: "respond" })}>Player speaks</Button>
        <Button size="sm" variant="outline" disabled={!inScene} onClick={() => dispatchMock({ type: "hint" })}>Hint</Button>
        <Button size="sm" variant="outline" disabled={!inScene} onClick={() => dispatchMock({ type: "repeat", slower: false })}>Repeat</Button>
        <Button size="sm" variant="outline" disabled={!inScene} onClick={() => dispatchMock({ type: "repeat", slower: true })}>Slower</Button>
        <Button size="sm" variant="outline" disabled={!inScene} onClick={() => dispatchMock({ type: "complete" })}>Complete</Button>
        <Button size="sm" variant="ghost" onClick={() => dispatchMock({ type: "reset" })}>Reset</Button>
      </div>
    </div>
  );
}
