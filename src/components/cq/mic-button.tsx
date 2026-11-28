import { useEffect, useRef, useState } from "react";
import { useGame } from "./game-provider";
import { cn } from "@/lib/utils";

interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function MicButton({ lang, onHeard, alwaysAdvance }: { lang: string; onHeard: (text: string) => void; alwaysAdvance?: boolean }) {
  const { isMock } = useGame();
  const [listening, setListening] = useState(false);
  const [live, setLive] = useState("");
  const recRef = useRef<Recognition | null>(null);
  const textRef = useRef("");
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    setSupported(Boolean(w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]));
  }, []);

  const toggle = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const w = window as unknown as Record<string, unknown>;
    const Ctor = (w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]) as (new () => Recognition) | undefined;
    if (!Ctor) {
      // No browser recognition: in mock mode still let the demo continue.
      if (isMock || alwaysAdvance) onHeard("");
      return;
    }
    const rec = new Ctor();
    rec.lang = lang;
    rec.interimResults = true;
    textRef.current = "";
    setLive("");
    rec.onresult = (e) => {
      const t = Array.from(e.results).map((r) => r[0]?.transcript ?? "").join(" ");
      textRef.current = t;
      setLive(t);
    };
    rec.onend = () => {
      setListening(false);
      onHeard(textRef.current);
    };
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={listening}
        aria-label={listening ? "Stop talking" : "Tap to talk"}
        className={cn(
          "grid size-20 place-items-center rounded-full border-4 border-card text-3xl shadow-paper transition-transform hover:scale-105",
          listening ? "animate-pulse-ring bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground",
        )}
      >
        {listening ? "■" : "🎙️"}
      </button>
      <span className="text-sm font-bold">{listening ? "Listening… tap to finish" : supported || isMock || alwaysAdvance ? "Tap to talk" : "Mic not supported here"}</span>
      {listening && live && <span className="font-hand text-xl">“{live}”</span>}
    </div>
  );
}
