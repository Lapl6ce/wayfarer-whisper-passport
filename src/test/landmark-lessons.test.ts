import { describe, expect, it } from "vitest";
import { LANDMARK_LESSONS } from "@/lib/landmark-lessons";
import { LANDMARKS } from "@/lib/landmarks";

describe("Curated landmark lessons", () => {
  it.each([
    ["eiffel", "paris", "fr-FR"], ["louvre", "paris", "fr-FR"],
    ["liberty", "nyc", "en-US"], ["empire", "nyc", "en-US"],
    ["bellas-artes", "mexico", "es-MX"], ["chapultepec", "mexico", "es-MX"],
    ["fuji", "tokyo", "ja-JP"], ["tokyo-tower", "tokyo", "ja-JP"],
    ["sensoji", "tokyo", "ja-JP"], ["meiji", "tokyo", "ja-JP"],
  ])("offers a local-language visitor conversation for %s", (id, city, lang) => {
    const lesson = LANDMARK_LESSONS[id];
    expect(lesson?.id).toBe(id);
    expect(lesson?.lang).toBe(lang);
    expect(LANDMARKS.find((l) => l.id === id)?.city).toBe(city);
    expect(lesson?.steps.length).toBeGreaterThanOrEqual(2);
  });

  it.each(["shibuya", "rainbow", "times-square", "brooklyn-bridge", "central-park", "zocalo"])(
    "keeps the passive sight %s collectible-only", (id) => {
      expect(LANDMARK_LESSONS[id]).toBeUndefined();
    },
  );
});