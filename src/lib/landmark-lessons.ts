import type { Culture, Phrase } from "./cityquest";
import type { LandmarkId } from "./landmarks";
import type { Look } from "./city-scene-art";
import { ADDITIONAL_LANDMARK_LESSONS } from "./additional-landmark-lessons";

export interface LessonStep {
  /** What the character says in the lesson's language. */
  npc: string;
  npcEn: string;
  /** Suggested answer the player can say. */
  you: string;
  youRomaji: string;
  youEn: string;
}

export interface LandmarkLesson {
  id: LandmarkId;
  lang: string;
  goal: string;
  person: Pick<Look, "name" | "role" | "hat" | "outfit">;
  sky: string;
  phrases: Phrase[];
  steps: LessonStep[];
  finale: { npc: string; npcEn: string };
  culture: Culture;
}

// Draft lesson content written in the frontend; the content team should verify facts and prices.
export const LANDMARK_LESSONS: Partial<Record<LandmarkId, LandmarkLesson>> = {
  ...ADDITIONAL_LANDMARK_LESSONS,
  fuji: {
    id: "fuji",
    lang: "ja-JP",
    goal: "Pay the climbing fee at the 5th Station gate and check in before your climb.",
    person: { name: "Kobayashi-san", role: "Trail gate staff", hat: "cap", outfit: "fill-matcha" },
    sky: "fill-water",
    phrases: [
      { text: "入山料はいくらですか？", pronunciation: "nyūzanryō wa ikura desu ka?", meaning: "How much is the climbing fee?" },
      { text: "予約しました", pronunciation: "yoyaku shimashita", meaning: "I made a reservation" },
      { text: "カードで払えますか？", pronunciation: "kādo de haraemasu ka?", meaning: "Can I pay by card?" },
      { text: "山小屋はどこですか？", pronunciation: "yamagoya wa doko desu ka?", meaning: "Where is the mountain hut?" },
    ],
    steps: [
      {
        npc: "こんにちは！登山ですか？入山料が必要です。",
        npcEn: "Hello! Are you climbing? There is a climbing fee.",
        you: "入山料はいくらですか？",
        youRomaji: "nyūzanryō wa ikura desu ka?",
        youEn: "How much is the climbing fee?",
      },
      {
        npc: "四千円です。予約はありますか？",
        npcEn: "It's 4,000 yen. Do you have a reservation?",
        you: "はい、予約しました。",
        youRomaji: "hai, yoyaku shimashita.",
        youEn: "Yes, I made a reservation.",
      },
      {
        npc: "ありがとうございます。お支払いはどうしますか？",
        npcEn: "Thank you. How would you like to pay?",
        you: "カードで払えますか？",
        youRomaji: "kādo de haraemasu ka?",
        youEn: "Can I pay by card?",
      },
    ],
    finale: { npc: "大丈夫です。気をつけて登ってください！", npcEn: "That's fine. Please climb safely!" },
    culture: {
      home: "Canadian parks often use a park pass bought once at the gate or online.",
      here: "Mt. Fuji trails charge a per-climber fee during the summer season, and toilets on the trail often cost a coin.",
      action: "Book ahead, carry cash and ¥100 coins, and pack layers: the summit is cold even in summer.",
    },
  },
  "tokyo-tower": {
    id: "tokyo-tower",
    lang: "ja-JP",
    goal: "Buy an adult ticket for the observation deck.",
    person: { name: "Ito-san", role: "Ticket counter", hat: "band", outfit: "fill-primary" },
    sky: "fill-sakura",
    phrases: [
      { text: "大人一枚ください", pronunciation: "otona ichimai kudasai", meaning: "One adult ticket, please" },
      { text: "展望台はどこですか？", pronunciation: "tenbōdai wa doko desu ka?", meaning: "Where is the observation deck?" },
      { text: "何時まで開いていますか？", pronunciation: "nanji made aite imasu ka?", meaning: "Until what time is it open?" },
    ],
    steps: [
      {
        npc: "いらっしゃいませ。チケットは何枚ですか？",
        npcEn: "Welcome. How many tickets?",
        you: "大人一枚ください。",
        youRomaji: "otona ichimai kudasai.",
        youEn: "One adult ticket, please.",
      },
      {
        npc: "はい、どうぞ。エレベーターはあちらです。",
        npcEn: "Here you go. The elevator is over there.",
        you: "何時まで開いていますか？",
        youRomaji: "nanji made aite imasu ka?",
        youEn: "Until what time is it open?",
      },
    ],
    finale: { npc: "夜十一時までです。楽しんでください！", npcEn: "Until 11 pm. Enjoy!" },
    culture: {
      home: "In Canada people sometimes drift around a queue.",
      here: "Lines in Japan are orderly and people wait in marked spots.",
      action: "Join the end of the line (最後尾, saikōbi) and have payment ready at the counter.",
    },
  },
  sensoji: {
    id: "sensoji",
    lang: "ja-JP",
    goal: "Ask a temple helper about drawing a fortune (omikuji).",
    person: { name: "Watanabe-san", role: "Temple helper", hat: "band", outfit: "fill-secondary" },
    sky: "fill-accent",
    phrases: [
      { text: "おみくじはどこですか？", pronunciation: "omikuji wa doko desu ka?", meaning: "Where are the fortunes?" },
      { text: "写真を撮ってもいいですか？", pronunciation: "shashin o totte mo ii desu ka?", meaning: "May I take a photo?" },
      { text: "どうすればいいですか？", pronunciation: "dō sureba ii desu ka?", meaning: "What should I do?" },
    ],
    steps: [
      {
        npc: "ようこそ浅草寺へ。何かお探しですか？",
        npcEn: "Welcome to Sensō-ji. Are you looking for something?",
        you: "おみくじはどこですか？",
        youRomaji: "omikuji wa doko desu ka?",
        youEn: "Where are the fortunes?",
      },
      {
        npc: "あちらです。箱を振って、番号の棒を出してください。",
        npcEn: "Over there. Shake the box and take out a numbered stick.",
        you: "悪い結果だったら、どうすればいいですか？",
        youRomaji: "warui kekka dattara, dō sureba ii desu ka?",
        youEn: "If I get a bad fortune, what should I do?",
      },
    ],
    finale: { npc: "結び所に結んでください。", npcEn: "Tie it at the rack provided." },
    culture: {
      home: "At home, a fortune is usually a fun fortune-cookie note you keep.",
      here: "At temples, people tie bad fortunes at a rack to leave the bad luck behind.",
      action: "Keep a good fortune; tie a bad one at the rack. Waft incense smoke toward you for good health.",
    },
  },
  meiji: {
    id: "meiji",
    lang: "ja-JP",
    goal: "Learn how to pray at the shrine and buy a charm (omamori).",
    person: { name: "Suzuki-san", role: "Shrine attendant", hat: "band", outfit: "fill-card" },
    sky: "fill-matcha",
    phrases: [
      { text: "お参りの仕方を教えてください", pronunciation: "omairi no shikata o oshiete kudasai", meaning: "Please teach me how to pray" },
      { text: "お守りをください", pronunciation: "omamori o kudasai", meaning: "A charm, please" },
      { text: "ありがとうございます", pronunciation: "arigatō gozaimasu", meaning: "Thank you very much" },
    ],
    steps: [
      {
        npc: "こんにちは。明治神宮へようこそ。",
        npcEn: "Hello. Welcome to Meiji Shrine.",
        you: "お参りの仕方を教えてください。",
        youRomaji: "omairi no shikata o oshiete kudasai.",
        youEn: "Please teach me how to pray.",
      },
      {
        npc: "二礼、二拍手、一礼です。お守りもありますよ。",
        npcEn: "Bow twice, clap twice, bow once. We also have charms.",
        you: "お守りをください。",
        youRomaji: "omamori o kudasai.",
        youEn: "A charm, please.",
      },
    ],
    finale: { npc: "どうぞ。良い旅を！", npcEn: "Here you are. Have a good trip!" },
    culture: {
      home: "In Canada you might walk straight into a church or historic site.",
      here: "At shrines you bow once at the torii gate and rinse your hands at the water basin first.",
      action: "Bow at the gate, walk at the side of the path (the centre is for the gods), then bow twice, clap twice, bow once.",
    },
  },
};
