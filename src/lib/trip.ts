// Frontend-only trip setup, stored in browser localStorage (not part of /state).
export type CityId = "paris" | "nyc" | "tokyo" | "bangkok";

export const CITIES: { id: CityId; name: string; country: string; language: string; flag: string; hello: string; emblem: string; passportWord: string; visaWord: string }[] = [
  { id: "paris", name: "Paris", country: "France", language: "French", flag: "🇫🇷", hello: "Bonjour", emblem: "⚜", passportWord: "Passeport", visaWord: "Visa" },
  { id: "nyc", name: "New York", country: "USA", language: "English", flag: "🇺🇸", hello: "Hey there", emblem: "★", passportWord: "Passport", visaWord: "Entry" },
  { id: "tokyo", name: "Tokyo", country: "Japan", language: "Japanese", flag: "🇯🇵", hello: "こんにちは", emblem: "旅", passportWord: "旅券", visaWord: "査証" },
  { id: "bangkok", name: "Bangkok", country: "Thailand", language: "Thai", flag: "🇹🇭", hello: "สวัสดี", emblem: "ช้าง", passportWord: "หนังสือเดินทาง", visaWord: "วีซ่า" },
];

export type TripSetup = { city: CityId; tripDays: number; daysUntil: number; minutesPerDay: number };

const KEY = "cq-trip-setup";

export function loadTrip(): TripSetup | null {
  if (typeof window === "undefined") return null;
  try {
    const t = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return t && CITIES.some((c) => c.id === t.city) ? t : null;
  } catch {
    return null;
  }
}
export function saveTrip(t: TripSetup) {
  localStorage.setItem(KEY, JSON.stringify(t));
}
export function cityOf(id: CityId) {
  return CITIES.find((c) => c.id === id)!;
}

// Reactive access so the map and scenes switch when the city changes.
import { useSyncExternalStore } from "react";
const listeners = new Set<() => void>();
let current: TripSetup | null | undefined;
export function getTrip(): TripSetup | null {
  if (current === undefined) current = loadTrip();
  return current;
}
export function setTrip(t: TripSetup) {
  saveTrip(t);
  current = t;
  listeners.forEach((l) => l());
}
export function useTrip(): TripSetup | null | undefined {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    getTrip,
    () => undefined,
  );
}
export function currentCity(): CityId {
  return getTrip()?.city ?? "tokyo";
}
