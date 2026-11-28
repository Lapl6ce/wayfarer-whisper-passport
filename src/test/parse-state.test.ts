import { describe, expect, it } from "vitest";
import { parseState } from "@/lib/cityquest";

describe("parseState v2", () => {
  it("defaults city to tokyo and keeps valid {city, scene} stamps, dropping malformed ones", () => {
    const s = parseState({ stamps: [{ city: "paris", scene: "station" }, "market", null, { city: 1 }] });
    expect(s.city).toBe("tokyo");
    expect(s.stamps).toEqual([{ city: "paris", scene: "station" }]);
  });
  it("reads city and passport city", () => {
    const s = parseState({ city: "nyc", passport: [{ city: "nyc", scene: "market", phrases: [], culture: null, trapAlert: null }] });
    expect(s.city).toBe("nyc");
    expect(s.passport[0]?.city).toBe("nyc");
  });
});
