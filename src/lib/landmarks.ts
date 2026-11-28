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

// Collection lives in this browser only (frontend workstream has no storage).
const KEY = "cityquest.collected";
const listeners = new Set<() => void>();
let cache: LandmarkId[] | null = null;
const EMPTY: LandmarkId[] = [];

function read(): LandmarkId[] {
  if (cache) return cache;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    cache = Array.isArray(raw) ? (raw.filter((x) => LANDMARKS.some((l) => l.id === x)) as LandmarkId[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

export function collect(id: LandmarkId): boolean {
  const cur = read();
  if (cur.includes(id)) return false;
  cache = [...cur, id];
  localStorage.setItem(KEY, JSON.stringify(cache));
  listeners.forEach((l) => l());
  return true;
}

export function resetCollection() {
  cache = [];
  localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

export function useCollected(): LandmarkId[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
}
