import type { CityId } from "./trip";
import type { SceneName } from "./cityquest";

export interface Look {
  name: string;
  role: string;
  hat: "cap" | "chef" | "band" | "none";
  outfit: string;
  bg: string;
}

interface SceneArt {
  person: Look;
  sign: string;
  detail: string;
  menu: string;
}

export const CITY_SCENE_ART: Record<CityId, Record<SceneName, SceneArt>> = {
  tokyo: {
    station: { person: { name: "Tanaka-san", role: "Station staff", hat: "cap", outfit: "fill-secondary", bg: "fill-water" }, sign: "新宿 Shinjuku", detail: "JR 山手線", menu: "渋谷 Shibuya" },
    restaurant: { person: { name: "Yamada-san", role: "Ramen chef", hat: "chef", outfit: "fill-card", bg: "fill-accent" }, sign: "ラーメン", detail: "いらっしゃいませ", menu: "味噌 · 醤油" },
    market: { person: { name: "Sato-san", role: "Market vendor", hat: "band", outfit: "fill-primary", bg: "fill-sakura" }, sign: "アメ横", detail: "いらっしゃい！", menu: "青果" },
  },
  paris: {
    station: { person: { name: "Camille", role: "Railway attendant", hat: "cap", outfit: "fill-secondary", bg: "fill-muted" }, sign: "Gare du Nord", detail: "Départs", menu: "Billets · RER" },
    restaurant: { person: { name: "Julien", role: "Bistro waiter", hat: "none", outfit: "fill-secondary", bg: "fill-water" }, sign: "LE BISTROT", detail: "Bienvenue", menu: "Plat du jour" },
    market: { person: { name: "Amélie", role: "Market vendor", hat: "none", outfit: "fill-matcha", bg: "fill-muted" }, sign: "ENFANTS ROUGES", detail: "Bonjour !", menu: "Fromages" },
  },
  nyc: {
    station: { person: { name: "Alex", role: "Transit attendant", hat: "cap", outfit: "fill-secondary", bg: "fill-accent" }, sign: "Grand Central", detail: "Departures", menu: "Tickets · Subway" },
    restaurant: { person: { name: "Sam", role: "Diner server", hat: "cap", outfit: "fill-primary", bg: "fill-water" }, sign: "DINER", detail: "All-day breakfast", menu: "Burgers · Coffee" },
    market: { person: { name: "Jordan", role: "Market vendor", hat: "none", outfit: "fill-secondary", bg: "fill-sakura" }, sign: "CHELSEA MARKET", detail: "Welcome in!", menu: "Fresh produce" },
  },
  mexico: {
    station: { person: { name: "Diego", role: "Metro attendant", hat: "cap", outfit: "fill-primary", bg: "fill-muted" }, sign: "Pino Suárez", detail: "Línea 2", menu: "Boletos · Salida" },
    restaurant: { person: { name: "Lucía", role: "Taquería cook", hat: "band", outfit: "fill-matcha", bg: "fill-accent" }, sign: "TAQUERÍA", detail: "¡Bienvenido!", menu: "Tacos al pastor" },
    market: { person: { name: "Rosa", role: "Market vendor", hat: "none", outfit: "fill-primary", bg: "fill-water" }, sign: "COYOACÁN", detail: "¡Pásele!", menu: "Frutas · Chiles" },
  },
};

export function sceneArt(city: CityId, scene: SceneName) {
  return CITY_SCENE_ART[city][scene];
}