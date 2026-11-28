import type { Culture, GameState, Phrase, SceneName, TrapAlert } from "./cityquest";
import { CITY_CONFIG } from "./cities";
import { currentCity } from "./trip";

function contentFor(): Record<SceneName, MockScene> {
  const city = currentCity();
  return city === "tokyo" ? MOCK_CONTENT : CITY_CONFIG[city].mock;
}

export interface MockScene {
  opening: string;
  openingTranslation: string;
  hint: string;
  reply: string;
  replyTranslation: string;
  utterance: string;
  phrases: Phrase[];
  culture: Culture | null;
  trapAlert: TrapAlert | null;
}

// Mock-only content for previewing the UI. The real content comes from the backend.
export const MOCK_CONTENT: Record<SceneName, MockScene> = {
  station: {
    opening: "いらっしゃいませ。どちらまで行かれますか？",
    openingTranslation: "Hello. Where are you heading?",
    hint: "Try: 渋谷はどこですか？ (Shibuya wa doko desu ka?)",
    reply: "渋谷なら、山手線の十四番線です。",
    replyTranslation: "For Shibuya, take the Yamanote Line from platform 14.",
    utterance: "Shibuya wa doko desu ka?",
    phrases: [
      { text: "〜はどこですか？", pronunciation: "~ wa doko desu ka?", meaning: "Where is ~?" },
      { text: "何番線ですか？", pronunciation: "nan-ban-sen desu ka?", meaning: "Which platform?" },
    ],
    culture: {
      home: "In Toronto you might chat on the subway or take a call.",
      here: "Tokyo trains are quiet; phone calls are seen as rude.",
      action: "Set your phone to silent mode (マナーモード) and keep voices low.",
    },
    trapAlert: null,
  },
  restaurant: {
    opening: "いらっしゃいませ！何名様ですか？",
    openingTranslation: "Welcome! How many people?",
    hint: "Try: ひとりです。(Hitori desu.)",
    reply: "かしこまりました。ご注文はお決まりですか？",
    replyTranslation: "Certainly. Have you decided what to order?",
    utterance: "Hitori desu.",
    phrases: [
      { text: "ひとりです", pronunciation: "hitori desu", meaning: "Just one person" },
      { text: "これをください", pronunciation: "kore o kudasai", meaning: "This one, please" },
      { text: "お会計お願いします", pronunciation: "okaikei onegaishimasu", meaning: "The bill, please" },
    ],
    culture: {
      home: "In Canada you tip 15–20% at a sit-down restaurant.",
      here: "Tipping is not customary in Japan and can cause confusion.",
      action: "Pay the listed price at the register and say ごちそうさまでした.",
    },
    trapAlert: null,
  },
  market: {
    opening: "いらっしゃい！安いよ、見てって！",
    openingTranslation: "Come on in! Cheap prices, take a look!",
    hint: "Try: これはいくらですか？ (Kore wa ikura desu ka?)",
    reply: "それは三千円だよ。",
    replyTranslation: "That one is 3,000 yen.",
    utterance: "Kore wa ikura desu ka?",
    phrases: [
      { text: "これはいくらですか？", pronunciation: "kore wa ikura desu ka?", meaning: "How much is this?" },
      { text: "見ているだけです", pronunciation: "mite iru dake desu", meaning: "I'm just looking" },
    ],
    culture: {
      home: "At Canadian flea markets haggling is often expected.",
      here: "Most Japanese shops use fixed prices; hard haggling is unusual.",
      action: "Ask the price politely and check it is written down before paying.",
    },
    trapAlert: {
      title: "Unpriced items and touts",
      advice: "If no price is shown, ask first. Walk away from touts who pull you into a shop.",
      sourceUrl: "https://www.japan.travel/en/plan/",
      sourceDate: "Mock source",
    },
  },
};

export function initialMockState(): GameState {
  return {
    sessionId: "demo",
    city: currentCity(),
    scene: "map",
    speechId: 0,
    reply: "",
    replyLang: "ja-JP",
    speechRate: 1,
    translation: "",
    hint: "",
    lastUtterance: "",
    phrases: [],
    culture: null,
    trapAlert: null,
    completed: false,
    stamps: [],
    passport: [],
  };
}

export type MockAction =
  | { type: "map" }
  | { type: "start"; scene: SceneName }
  | { type: "respond" }
  | { type: "hint" }
  | { type: "repeat"; slower: boolean }
  | { type: "complete" }
  | { type: "reset" };

export function mockReducer(s: GameState, a: MockAction): GameState {
  const cur = s.scene as SceneName;
  const c = contentFor()[cur] as MockScene | undefined;
  switch (a.type) {
    case "map":
      return { ...s, scene: "map", reply: "", translation: "", hint: "", lastUtterance: "", phrases: [], culture: null, trapAlert: null, completed: false };
    case "start": {
      const m = contentFor()[a.scene];
      return { ...s, city: currentCity(), replyLang: CITY_CONFIG[currentCity()].lang, scene: a.scene, speechId: s.speechId + 1, reply: m.opening, translation: m.openingTranslation, speechRate: 1, hint: "", lastUtterance: "", phrases: m.phrases, culture: null, trapAlert: null, completed: false };
    }
    case "respond":
      if (!c) return s;
      return { ...s, speechId: s.speechId + 1, reply: c.reply, translation: c.replyTranslation, lastUtterance: c.utterance, speechRate: 1 };
    case "hint":
      return c ? { ...s, hint: c.hint } : s;
    case "repeat":
      return s.reply ? { ...s, speechId: s.speechId + 1, speechRate: a.slower ? 0.75 : 1 } : s;
    case "complete": {
      if (!c || s.completed) return s;
      const city = currentCity();
      const stamps = s.stamps.some((st) => st.city === city && st.scene === cur) ? s.stamps : [...s.stamps, { city, scene: cur }];
      const passport = s.passport.some((p) => p.city === city && p.scene === cur)
        ? s.passport
        : [...s.passport, { city, scene: cur, phrases: c.phrases, culture: c.culture, trapAlert: c.trapAlert }];
      return { ...s, completed: true, culture: c.culture, trapAlert: c.trapAlert, stamps, passport };
    }
    case "reset":
      return { ...initialMockState(), speechId: s.speechId };
  }
}
