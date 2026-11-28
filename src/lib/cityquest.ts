export type SceneName = "station" | "restaurant" | "market";
export type ViewScene = "map" | SceneName;

export interface Phrase {
  text: string;
  pronunciation: string;
  meaning: string;
}
export interface Culture {
  home: string;
  here: string;
  action: string;
}
export interface TrapAlert {
  title: string;
  advice: string;
  sourceUrl: string;
  sourceDate: string;
}
export interface StampEntry {
  city: string;
  scene: string;
}
export interface PassportItem {
  city: string;
  scene: string;
  phrases: Phrase[];
  culture: Culture | null;
  trapAlert: TrapAlert | null;
}
export interface GameState {
  sessionId: string;
  city: string;
  scene: string;
  speechId: number;
  reply: string;
  replyLang: string;
  speechRate: number;
  translation: string;
  hint: string;
  lastUtterance: string;
  phrases: Phrase[];
  culture: Culture | null;
  trapAlert: TrapAlert | null;
  completed: boolean;
  stamps: StampEntry[];
  passport: PassportItem[];
}

export const SCENES: SceneName[] = ["station", "restaurant", "market"];

export const SCENE_INFO: Record<SceneName, { title: string; jp: string; place: string; emoji: string }> = {
  station: { title: "The Station", jp: "駅", place: "Shinjuku Station", emoji: "🚉" },
  restaurant: { title: "The Restaurant", jp: "食堂", place: "A ramen counter", emoji: "🍜" },
  market: { title: "The Market", jp: "市場", place: "Ameyoko Market", emoji: "🏮" },
};

export function isSceneName(s: string): s is SceneName {
  return (SCENES as string[]).includes(s);
}

export function sceneLabel(s: string): string {
  return isSceneName(s) ? SCENE_INFO[s].title : s;
}

/** Normalises an unknown /state payload into a GameState without renaming fields. */
export function parseState(raw: unknown): GameState {
  if (!raw || typeof raw !== "object") throw new Error("State is not an object");
  const r = raw as Record<string, unknown>;
  const str = (v: unknown, d = "") => (typeof v === "string" ? v : d);
  const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
  return {
    sessionId: str(r["sessionId"]),
    city: str(r["city"], "tokyo") || "tokyo",
    scene: str(r["scene"], "map"),
    speechId: typeof r["speechId"] === "number" ? r["speechId"] : 0,
    reply: str(r["reply"]),
    replyLang: str(r["replyLang"], "ja-JP"),
    speechRate: typeof r["speechRate"] === "number" ? r["speechRate"] : 1,
    translation: str(r["translation"]),
    hint: str(r["hint"]),
    lastUtterance: str(r["lastUtterance"]),
    phrases: arr<Phrase>(r["phrases"]),
    culture: (r["culture"] as Culture | null) ?? null,
    trapAlert: (r["trapAlert"] as TrapAlert | null) ?? null,
    completed: r["completed"] === true,
    stamps: arr<unknown>(r["stamps"]).filter(
      (x): x is StampEntry => !!x && typeof x === "object" && typeof (x as StampEntry).city === "string" && typeof (x as StampEntry).scene === "string",
    ).map((x) => ({ city: x.city, scene: x.scene })),
    passport: arr<unknown>(r["passport"])
      .filter((x): x is PassportItem => !!x && typeof x === "object" && typeof (x as PassportItem).scene === "string")
      .map((x) => ({ ...x, city: typeof x.city === "string" ? x.city : "tokyo", phrases: Array.isArray(x.phrases) ? x.phrases : [] })),
  };
}
