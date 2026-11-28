import { describe, expect, it } from "vitest";
import { CITY_SCENE_ART, sceneArt } from "@/lib/city-scene-art";
import { CITY_CONFIG } from "@/lib/cities";
import { initialMockState, mockReducer } from "@/lib/mock-state";
import { setTrip } from "@/lib/trip";

describe("City-specific stops", () => {
  it.each([
    ["tokyo", "ja-JP"],
    ["paris", "fr-FR"],
    ["nyc", "en-US"],
    ["mexico", "es-MX"],
  ] as const)("uses %s people, settings and conversation language", (city, lang) => {
    setTrip({ city, tripDays: 7, daysUntil: 30, minutesPerDay: 10 });
    for (const scene of ["station", "restaurant", "market"] as const) {
      expect(sceneArt(city, scene)).toBe(CITY_SCENE_ART[city][scene]);
      if (city !== "tokyo") expect(sceneArt(city, scene)).not.toBe(CITY_SCENE_ART.tokyo[scene]);
      const state = mockReducer(initialMockState(), { type: "start", scene });
      expect(state.replyLang).toBe(lang);
      if (city !== "tokyo") {
        expect(state.reply).toBe(CITY_CONFIG[city].mock[scene].opening);
        expect(state.phrases).toEqual(CITY_CONFIG[city].mock[scene].phrases);
      }
    }
  });
});