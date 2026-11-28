// Frontend-only per-city map and preview content. Real conversations still come from /state.
import type { CityId } from "./trip";
import type { Culture, Phrase, SceneName, TrapAlert } from "./cityquest";

export type Art = "tower" | "skytree" | "mountain" | "temple" | "torii" | "crossing" | "bridge" | "arch" | "cathedral" | "pyramid" | "statue" | "skyscraper" | "park" | "palace" | "stupa";

export interface CityLandmark { id: string; name: string; local: string; fact: string; x: number; y: number; art: Art }

export interface MockScene {
  opening: string; openingTranslation: string; hint: string; reply: string; replyTranslation: string;
  utterance: string; phrases: Phrase[]; culture: Culture | null; trapAlert: TrapAlert | null;
}

export interface CityConfig {
  lang: string;
  waterFill?: { d: string; label: string; lx: number; ly: number };
  rivers: { d: string; width: number; label: string; lx: number; ly: number; rot: number }[];
  parks: { cx: number; cy: number; rx: number; ry: number; label: string }[];
  rail: string;
  districts: { x: number; y: number; t: string }[];
  scenes: Record<SceneName, { place: string; local: string; fact: string; emoji: string }>;
  landmarks: CityLandmark[];
  mock: Record<SceneName, MockScene>;
}

const home = "In Canada";

export const CITY_CONFIG: Record<CityId, CityConfig> = {
  tokyo: {
    lang: "ja-JP",
    waterFill: { d: "M560 500 Q640 430 760 450 Q840 400 900 420 V500Z", label: "Tokyo Bay 東京湾", lx: 680, ly: 492 },
    rivers: [{ d: "M760 0 Q720 120 780 220 T720 440 L740 460", width: 22, label: "Sumida River", lx: 790, ly: 300, rot: 70 }],
    parks: [
      { cx: 330, cy: 200, rx: 60, ry: 40, label: "Yoyogi Park" },
      { cx: 560, cy: 80, rx: 55, ry: 32, label: "Ueno Park" },
      { cx: 475, cy: 240, rx: 45, ry: 30, label: "Imperial Palace" },
    ],
    rail: "JR Yamanote Line",
    districts: [
      { x: 140, y: 150, t: "Shinjuku 新宿" }, { x: 300, y: 390, t: "Shibuya 渋谷" }, { x: 560, y: 120, t: "Ueno 上野" },
      { x: 640, y: 30, t: "Asakusa 浅草" }, { x: 600, y: 410, t: "Ginza 銀座" },
    ],
    scenes: {
      station: { place: "Shinjuku Station", local: "駅", emoji: "🚉", fact: "Shinjuku Station has more than 200 exits." },
      restaurant: { place: "A ramen counter", local: "食堂", emoji: "🍜", fact: "Slurping your noodles is polite — it cools them down." },
      market: { place: "Ameyoko Market", local: "市場", emoji: "🏮", fact: "Ameyoko began as a market under the train tracks." },
    },
    landmarks: [
      { id: "tokyo-tower", name: "Tokyo Tower", local: "東京タワー", fact: "A 333 m red-and-white tower opened in 1958.", x: 410, y: 440, art: "tower" },
      { id: "skytree", name: "Tokyo Skytree", local: "東京スカイツリー", fact: "At 634 m, Japan's tallest structure.", x: 860, y: 250, art: "skytree" },
      { id: "fuji", name: "Mt. Fuji", local: "富士山", fact: "Visible from Tokyo on clear winter days.", x: 120, y: 400, art: "mountain" },
      { id: "sensoji", name: "Sensō-ji", local: "浅草寺", fact: "Tokyo's oldest temple, in Asakusa.", x: 700, y: 90, art: "temple" },
      { id: "meiji", name: "Meiji Shrine", local: "明治神宮", fact: "A Shinto shrine in the forest next to Yoyogi Park.", x: 410, y: 180, art: "torii" },
      { id: "shibuya", name: "Shibuya Crossing", local: "渋谷スクランブル", fact: "One of the busiest pedestrian crossings in the world.", x: 300, y: 478, art: "crossing" },
      { id: "rainbow", name: "Rainbow Bridge", local: "レインボーブリッジ", fact: "A suspension bridge across Tokyo Bay to Odaiba.", x: 600, y: 485, art: "bridge" },
    ],
    mock: {} as Record<SceneName, MockScene>, // filled from mock-state.ts (original Tokyo content)
  },
  paris: {
    lang: "fr-FR",
    rivers: [{ d: "M0 330 Q200 260 380 360 Q560 450 700 330 Q800 250 900 280", width: 26, label: "La Seine", lx: 520, ly: 425, rot: 0 }],
    parks: [
      { cx: 120, cy: 200, rx: 70, ry: 45, label: "Bois de Boulogne" },
      { cx: 520, cy: 460, rx: 50, ry: 28, label: "Jardin du Luxembourg" },
      { cx: 470, cy: 200, rx: 55, ry: 24, label: "Jardin des Tuileries" },
    ],
    rail: "Métro Ligne 1",
    districts: [
      { x: 620, y: 40, t: "Montmartre" }, { x: 330, y: 150, t: "Champs-Élysées" }, { x: 760, y: 190, t: "Le Marais" },
      { x: 640, y: 490, t: "Quartier Latin" }, { x: 150, y: 470, t: "Montparnasse" },
    ],
    scenes: {
      station: { place: "Gare du Nord", local: "gare", emoji: "🚉", fact: "Gare du Nord is the busiest train station in Europe." },
      restaurant: { place: "A corner bistro", local: "bistrot", emoji: "🥐", fact: "Waiters won't bring the bill until you ask for it." },
      market: { place: "Marché des Enfants Rouges", local: "marché", emoji: "🧀", fact: "Paris's oldest covered market, opened in 1615." },
    },
    landmarks: [
      { id: "eiffel", name: "Eiffel Tower", local: "Tour Eiffel", fact: "Built for the 1889 World's Fair.", x: 160, y: 390, art: "tower" },
      { id: "louvre", name: "The Louvre", local: "Musée du Louvre", fact: "The world's most-visited art museum.", x: 580, y: 230, art: "pyramid" },
      { id: "notre-dame", name: "Notre-Dame", local: "Notre-Dame de Paris", fact: "A Gothic cathedral on an island in the Seine.", x: 720, y: 350, art: "cathedral" },
      { id: "arc", name: "Arc de Triomphe", local: "Arc de Triomphe", fact: "Twelve avenues meet at its roundabout.", x: 230, y: 130, art: "arch" },
      { id: "sacre-coeur", name: "Sacré-Cœur", local: "Basilique du Sacré-Cœur", fact: "The white basilica on top of Montmartre hill.", x: 530, y: 80, art: "palace" },
    ],
    mock: {
      station: {
        opening: "Bonjour ! Vous allez où ?", openingTranslation: "Hello! Where are you going?",
        hint: "Try: Un billet pour Versailles, s'il vous plaît.", reply: "Prenez le RER C, voie 4.", replyTranslation: "Take the RER C, platform 4.",
        utterance: "Un billet pour Versailles, s'il vous plaît.",
        phrases: [
          { text: "Un billet pour…, s'il vous plaît", pronunciation: "uhn bee-yeh poor… seel voo pleh", meaning: "A ticket to…, please" },
          { text: "C'est quelle voie ?", pronunciation: "seh kel vwah?", meaning: "Which platform is it?" },
        ],
        culture: { home: `${home} you can skip greetings with staff.`, here: "In France, starting without « Bonjour » seems rude.", action: "Always say Bonjour before asking anything." },
        trapAlert: null,
      },
      restaurant: {
        opening: "Bonsoir ! Une table pour combien ?", openingTranslation: "Good evening! A table for how many?",
        hint: "Try: Pour une personne, s'il vous plaît.", reply: "Très bien. Vous avez choisi ?", replyTranslation: "Very good. Have you chosen?",
        utterance: "Pour une personne, s'il vous plaît.",
        phrases: [
          { text: "Pour une personne", pronunciation: "poor ewn pair-sonn", meaning: "For one person" },
          { text: "L'addition, s'il vous plaît", pronunciation: "la-dee-syon seel voo pleh", meaning: "The bill, please" },
        ],
        culture: { home: `${home} you tip 15–20%.`, here: "Service is included in French menu prices.", action: "Rounding up or leaving a euro or two is enough." },
        trapAlert: null,
      },
      market: {
        opening: "Bonjour ! Qu'est-ce qui vous ferait plaisir ?", openingTranslation: "Hello! What would you like?",
        hint: "Try: C'est combien ?", reply: "Quatre euros le kilo.", replyTranslation: "Four euros a kilo.", utterance: "C'est combien ?",
        phrases: [
          { text: "C'est combien ?", pronunciation: "seh kom-byan?", meaning: "How much is it?" },
          { text: "Je regarde seulement", pronunciation: "zhuh ruh-gard suhl-mon", meaning: "I'm just looking" },
        ],
        culture: { home: `${home} you pick up produce yourself.`, here: "At French market stalls the vendor usually serves you.", action: "Point and let the vendor pick for you." },
        trapAlert: { title: "Pickpockets in crowds", advice: "Keep bags zipped in busy markets and on the métro.", sourceUrl: "https://travel.gc.ca/destinations/france", sourceDate: "Mock source" },
      },
    },
  },
  nyc: {
    lang: "en-US",
    rivers: [
      { d: "M120 0 Q90 250 140 500", width: 40, label: "Hudson River", lx: 60, ly: 260, rot: 80 },
      { d: "M820 0 Q860 250 780 500", width: 30, label: "East River", lx: 850, ly: 230, rot: 80 },
    ],
    parks: [{ cx: 470, cy: 110, rx: 130, ry: 45, label: "Central Park" }, { cx: 380, cy: 420, rx: 30, ry: 18, label: "Washington Sq." }],
    rail: "Subway · Line 1",
    districts: [
      { x: 470, y: 30, t: "Upper West Side" }, { x: 600, y: 230, t: "Midtown" }, { x: 250, y: 360, t: "Chelsea" },
      { x: 600, y: 400, t: "SoHo" }, { x: 420, y: 490, t: "Financial District" },
    ],
    scenes: {
      station: { place: "Grand Central", local: "station", emoji: "🚇", fact: "Grand Central has 44 platforms — the most in the world." },
      restaurant: { place: "A classic diner", local: "diner", emoji: "🍔", fact: "Many diners serve breakfast all day." },
      market: { place: "Chelsea Market", local: "market", emoji: "🛍️", fact: "Chelsea Market is in a former cookie factory." },
    },
    landmarks: [
      { id: "liberty", name: "Statue of Liberty", local: "Liberty Island", fact: "A gift from France in 1886.", x: 200, y: 490, art: "statue" },
      { id: "empire", name: "Empire State Building", local: "34th St", fact: "Its spire lights up in different colours.", x: 380, y: 290, art: "skyscraper" },
      { id: "times-square", name: "Times Square", local: "Broadway & 7th", fact: "Its New Year's ball drop began in 1907.", x: 340, y: 210, art: "crossing" },
      { id: "brooklyn-bridge", name: "Brooklyn Bridge", local: "Lower Manhattan", fact: "Opened in 1883 — you can walk across it.", x: 760, y: 460, art: "bridge" },
      { id: "central-park", name: "Central Park", local: "Manhattan", fact: "Bigger than the country of Monaco.", x: 560, y: 120, art: "park" },
    ],
    mock: {
      station: {
        opening: "Hey, need help? Where you headed?", openingTranslation: "Hello, do you need help? Where are you going?",
        hint: "Try: How do I get to Brooklyn?", reply: "Take the 4 train downtown, two stops.", replyTranslation: "Take subway line 4 south for two stops.",
        utterance: "How do I get to Brooklyn?",
        phrases: [
          { text: "How do I get to…?", pronunciation: "how doo eye get too", meaning: "Asking for directions" },
          { text: "Uptown or downtown?", pronunciation: "up-town or down-town", meaning: "Which direction (north or south)?" },
        ],
        culture: { home: "At home stations are often calm.", here: "New Yorkers walk fast and keep right on stairs.", action: "Step aside before stopping to check your map." },
        trapAlert: null,
      },
      restaurant: {
        opening: "Hi there! Just one today?", openingTranslation: "Hello! Only one person today?",
        hint: "Try: Yes, just me. Can I see a menu?", reply: "Sure thing, coffee while you look?", replyTranslation: "Of course — would you like coffee while you read it?",
        utterance: "Yes, just me. Can I see a menu?",
        phrases: [
          { text: "Can I get the check?", pronunciation: "can eye get the chek", meaning: "The bill, please" },
          { text: "To go, please", pronunciation: "too go pleez", meaning: "Takeaway, please" },
        ],
        culture: { home: `${home} you tip about 15%.`, here: "NYC servers expect 18–20% tips.", action: "Add 18–20% before tax to your bill." },
        trapAlert: null,
      },
      market: {
        opening: "Welcome in! Looking for anything special?", openingTranslation: "Welcome! Looking for something in particular?",
        hint: "Try: How much is this?", reply: "That's twelve bucks.", replyTranslation: "That is twelve dollars.", utterance: "How much is this?",
        phrases: [
          { text: "How much is this?", pronunciation: "how much iz this", meaning: "Asking the price" },
          { text: "Just browsing", pronunciation: "just brow-zing", meaning: "I'm just looking" },
        ],
        culture: { home: "Canadian prices often show tax already.", here: "NYC sales tax (~8.9%) is added at the register.", action: "Expect to pay a bit more than the sticker price." },
        trapAlert: { title: "Fake ticket sellers", advice: "Buy attraction tickets only from official booths or websites.", sourceUrl: "https://www.nyctourism.com/", sourceDate: "Mock source" },
      },
    },
  },
  bangkok: {
    lang: "th-TH",
    rivers: [{ d: "M200 0 Q120 150 230 260 Q330 360 180 500", width: 34, label: "Chao Phraya River", lx: 60, ly: 180, rot: 70 }],
    parks: [{ cx: 640, cy: 340, rx: 70, ry: 40, label: "Lumphini Park" }, { cx: 520, cy: 60, rx: 60, ry: 28, label: "Chatuchak Park" }],
    rail: "BTS Skytrain",
    districts: [
      { x: 360, y: 120, t: "Rattanakosin" }, { x: 430, y: 410, t: "Silom สีลม" }, { x: 760, y: 260, t: "Sukhumvit" },
      { x: 600, y: 140, t: "Siam สยาม" }, { x: 340, y: 490, t: "Chinatown เยาวราช" },
    ],
    scenes: {
      station: { place: "Hua Lamphong Station", local: "สถานี", emoji: "🚆", fact: "Bangkok's historic station opened in 1916." },
      restaurant: { place: "A street-food stall", local: "ร้านอาหาร", emoji: "🍜", fact: "Thai food is eaten with a spoon; the fork just pushes." },
      market: { place: "Chatuchak Market", local: "ตลาด", emoji: "🛺", fact: "Chatuchak has over 15,000 stalls." },
    },
    landmarks: [
      { id: "grand-palace", name: "Grand Palace", local: "พระบรมมหาราชวัง", fact: "Home of Thai kings since 1782.", x: 330, y: 200, art: "palace" },
      { id: "wat-arun", name: "Wat Arun", local: "วัดอรุณ", fact: "The Temple of Dawn, decorated with porcelain.", x: 110, y: 330, art: "stupa" },
      { id: "wat-pho", name: "Wat Pho", local: "วัดโพธิ์", fact: "Home of a 46 m reclining Buddha.", x: 380, y: 300, art: "temple" },
      { id: "mahanakhon", name: "King Power Mahanakhon", local: "มหานคร", fact: "A pixelated skyscraper with a glass skywalk.", x: 520, y: 460, art: "skyscraper" },
      { id: "floating", name: "Floating Market", local: "ตลาดน้ำ", fact: "Vendors sell food straight from their boats.", x: 840, y: 440, art: "bridge" },
    ],
    mock: {
      station: {
        opening: "สวัสดีครับ ไปไหนครับ", openingTranslation: "Hello! Where are you going?",
        hint: "Try: ไปอยุธยาครับ (bpai Ayutthaya khrap)", reply: "รถไฟออกชานชาลาสามครับ", replyTranslation: "The train leaves from platform three.",
        utterance: "bpai Ayutthaya khrap",
        phrases: [
          { text: "ไป…ครับ/ค่ะ", pronunciation: "bpai… khrap/kha", meaning: "I'm going to…" },
          { text: "…อยู่ที่ไหน", pronunciation: "…yoo tee nai?", meaning: "Where is…?" },
        ],
        culture: { home: "At home feet up on a seat is just rude.", here: "Pointing feet at people or monks is very disrespectful.", action: "Give up seats marked for monks and keep feet down." },
        trapAlert: null,
      },
      restaurant: {
        opening: "สวัสดีค่ะ รับอะไรดีคะ", openingTranslation: "Hello! What would you like?",
        hint: "Try: ผัดไทยหนึ่งจานครับ (phat thai neung jaan khrap)", reply: "เผ็ดไหมคะ", replyTranslation: "Spicy?",
        utterance: "phat thai neung jaan khrap",
        phrases: [
          { text: "ไม่เผ็ด", pronunciation: "mai phet", meaning: "Not spicy" },
          { text: "เช็คบิลครับ/ค่ะ", pronunciation: "chek bin khrap/kha", meaning: "The bill, please" },
        ],
        culture: { home: `${home} you tip 15–20%.`, here: "Street stalls don't expect tips.", action: "Pay the stall price; leave small change at sit-down places." },
        trapAlert: null,
      },
      market: {
        opening: "เชิญค่ะ ลดราคาค่ะ", openingTranslation: "Come in! Discounts!",
        hint: "Try: เท่าไหร่ครับ (tao rai khrap)", reply: "สามร้อยบาทค่ะ", replyTranslation: "Three hundred baht.", utterance: "tao rai khrap",
        phrases: [
          { text: "เท่าไหร่", pronunciation: "tao rai?", meaning: "How much?" },
          { text: "ลดได้ไหม", pronunciation: "lot dai mai?", meaning: "Can you lower the price?" },
        ],
        culture: { home: "Canadian shops have fixed prices.", here: "Friendly bargaining is normal at Thai markets.", action: "Smile and offer about two-thirds of the first price." },
        trapAlert: { title: "“The palace is closed” scam", advice: "Ignore strangers who say a sight is closed and offer a tuk-tuk tour.", sourceUrl: "https://travel.gc.ca/destinations/thailand", sourceDate: "Mock source" },
      },
    },
  },
};

export const ALL_LANDMARKS: (CityLandmark & { city: CityId })[] = (Object.keys(CITY_CONFIG) as CityId[]).flatMap((city) =>
  CITY_CONFIG[city].landmarks.map((l) => ({ ...l, city })),
);
