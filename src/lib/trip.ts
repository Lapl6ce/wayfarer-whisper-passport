// Frontend-only trip setup, stored in browser localStorage (not part of /state).
export type CityId = "paris" | "nyc" | "tokyo" | "bangkok";

export const CITIES: { id: CityId; name: string; country: string; language: string; flag: string; hello: string }[] = [
  { id: "paris", name: "Paris", country: "France", language: "French", flag: "🇫🇷", hello: "Bonjour" },
  { id: "nyc", name: "New York", country: "USA", language: "English", flag: "🇺🇸", hello: "Hey there" },
  { id: "tokyo", name: "Tokyo", country: "Japan", language: "Japanese", flag: "🇯🇵", hello: "こんにちは" },
  { id: "bangkok", name: "Bangkok", country: "Thailand", language: "Thai", flag: "🇹🇭", hello: "สวัสดี" },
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
