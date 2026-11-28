import { useSyncExternalStore } from "react";

import { ALL_LANDMARKS, type Art } from "./cities";
import type { CityId } from "./trip";

export type LandmarkId = string;

export interface Landmark {
  id: LandmarkId;
  city: CityId;
  name: string;
  jp: string;
  fact: string;
  art: Art;
  /** Position on the 900x500 map, bottom-centre of the icon. */
  x: number;
  y: number;
}

export const LANDMARKS: Landmark[] = ALL_LANDMARKS.map((l) => ({ ...l, jp: l.local }));
export const landmarksFor = (city: CityId) => LANDMARKS.filter((l) => l.city === city);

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
