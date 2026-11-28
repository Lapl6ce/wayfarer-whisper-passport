import { useSyncExternalStore } from "react";

export type LandmarkId = "tokyo-tower" | "skytree" | "fuji" | "sensoji" | "meiji" | "shibuya" | "rainbow";

export interface Landmark {
  id: LandmarkId;
  name: string;
  jp: string;
  fact: string;
  /** Position on the 900x500 map, bottom-centre of the icon. */
  x: number;
  y: number;
}

export const LANDMARKS: Landmark[] = [
  { id: "tokyo-tower", name: "Tokyo Tower", jp: "東京タワー", fact: "A 333 m red-and-white tower opened in 1958.", x: 410, y: 440 },
  { id: "skytree", name: "Tokyo Skytree", jp: "東京スカイツリー", fact: "At 634 m, Japan's tallest structure.", x: 860, y: 250 },
  { id: "fuji", name: "Mt. Fuji", jp: "富士山", fact: "Visible from Tokyo on clear winter days.", x: 120, y: 400 },
  { id: "sensoji", name: "Sensō-ji", jp: "浅草寺", fact: "Tokyo's oldest temple, in Asakusa.", x: 700, y: 90 },
  { id: "meiji", name: "Meiji Shrine", jp: "明治神宮", fact: "A Shinto shrine in the forest next to Yoyogi Park.", x: 410, y: 180 },
  { id: "shibuya", name: "Shibuya Crossing", jp: "渋谷スクランブル", fact: "One of the busiest pedestrian crossings in the world.", x: 300, y: 478 },
  { id: "rainbow", name: "Rainbow Bridge", jp: "レインボーブリッジ", fact: "A suspension bridge across Tokyo Bay to Odaiba.", x: 600, y: 485 },
];

// Stored in this browser only (frontend workstream has no storage).
function makeSetStore<T extends string>(key: string, valid: (x: unknown) => x is T) {
  const listeners = new Set<() => void>();
  let cache: T[] | null = null;
  const EMPTY: T[] = [];
  const read = (): T[] => {
    if (cache) return cache;
    try {
      const raw = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown;
      cache = Array.isArray(raw) ? raw.filter(valid) : [];
    } catch {
      cache = [];
    }
    return cache;
  };
  const add = (id: T): boolean => {
    const cur = read();
    if (cur.includes(id)) return false;
    cache = [...cur, id];
    localStorage.setItem(key, JSON.stringify(cache));
    listeners.forEach((l) => l());
    return true;
  };
  const use = (): T[] =>
    useSyncExternalStore(
      (cb) => {
        listeners.add(cb);
        return () => listeners.delete(cb);
      },
      read,
      () => EMPTY,
    );
  return { add, use };
}

const collection = makeSetStore<LandmarkId>("cityquest.collected", (x): x is LandmarkId => LANDMARKS.some((l) => l.id === x));
export const collect = collection.add;
export const useCollected = collection.use;

const visited = makeSetStore<string>("cityquest.visitedStops", (x): x is string => typeof x === "string");
/** Map stops the player has opened at least once; unvisited pins render greyed out. */
export const markVisited = visited.add;
export const useVisitedStops = visited.use;

const lessons = makeSetStore<LandmarkId>("cityquest.lessonsDone", (x): x is LandmarkId => LANDMARKS.some((l) => l.id === x));
export const markLessonDone = lessons.add;
export const useLessonsDone = lessons.use;
