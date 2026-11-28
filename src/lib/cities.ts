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
      { cx: 590, cy: 250, rx: 45, ry: 28, label: "Imperial Palace" },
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
      { x: 620, y: 40, t: "Montmartre" }, { x: 410, y: 120, t: "Champs-Élysées" }, { x: 760, y: 190, t: "Le Marais" },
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
      { id: "brooklyn-bridge", name: "Brooklyn Bridge", local: "Lower Manhattan", fact: "Opened in 1883 — you can walk across it.", x: 690, y: 455, art: "bridge" },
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
  mexico: {
    lang: "es-MX",
    rivers: [{ d: "M0 120 Q250 90 420 140", width: 18, label: "Canal Nacional", lx: 60, ly: 100, rot: -5 }],
    parks: [
      { cx: 150, cy: 360, rx: 90, ry: 55, label: "Bosque de Chapultepec" },
      { cx: 720, cy: 420, rx: 55, ry: 26, label: "Parque México" },
      { cx: 560, cy: 90, rx: 50, ry: 24, label: "Alameda Central" },
    ],
    rail: "Metro Línea 1",
    districts: [
      { x: 700, y: 40, t: "Centro Histórico" }, { x: 330, y: 160, t: "Reforma" }, { x: 420, y: 470, t: "Roma Norte" },
      { x: 780, y: 260, t: "Condesa" }, { x: 140, y: 470, t: "Polanco" },
    ],
    scenes: {
      station: { place: "Metro Pino Suárez", local: "metro", emoji: "🚇", fact: "Every metro station has its own picture icon." },
      restaurant: { place: "A taquería", local: "taquería", emoji: "🌮", fact: "Tacos al pastor were inspired by Lebanese shawarma." },
      market: { place: "Mercado de Coyoacán", local: "mercado", emoji: "🌶️", fact: "Markets sell over 60 kinds of chili." },
    },
    landmarks: [
      { id: "angel", name: "Ángel de la Independencia", local: "El Ángel", fact: "A golden angel statue on Paseo de la Reforma.", x: 360, y: 210, art: "statue" },
      { id: "bellas-artes", name: "Palacio de Bellas Artes", local: "Bellas Artes", fact: "Famous for its orange-and-gold dome.", x: 560, y: 170, art: "palace" },
      { id: "zocalo", name: "Zócalo", local: "Plaza de la Constitución", fact: "One of the largest city squares in the world.", x: 800, y: 130, art: "crossing" },
      { id: "cathedral-mx", name: "Metropolitan Cathedral", local: "Catedral Metropolitana", fact: "Took nearly 250 years to build.", x: 830, y: 360, art: "cathedral" },
      { id: "teotihuacan", name: "Teotihuacán", local: "Pirámide del Sol", fact: "An ancient city with giant pyramids, an hour away.", x: 100, y: 200, art: "pyramid" },
      { id: "chapultepec", name: "Chapultepec Castle", local: "Castillo de Chapultepec", fact: "The only royal castle in the Americas.", x: 270, y: 400, art: "arch" },
    ],
    mock: {
      station: {
        opening: "¡Buenas! ¿A dónde va?", openingTranslation: "Hi! Where are you going?",
        hint: "Try: ¿Cómo llego al Zócalo?", reply: "Tome la línea dos, dirección Cuatro Caminos.", replyTranslation: "Take line two towards Cuatro Caminos.",
        utterance: "¿Cómo llego al Zócalo?",
        phrases: [
          { text: "¿Cómo llego a…?", pronunciation: "KOH-moh YEH-goh ah", meaning: "How do I get to…?" },
          { text: "Un boleto, por favor", pronunciation: "oon boh-LEH-toh por fah-VOR", meaning: "One ticket, please" },
        ],
        culture: { home: "At home metro cars are mixed.", here: "Rush-hour cars at the front are reserved for women and children.", action: "Check the signs on the platform before you board." },
        trapAlert: null,
      },
      restaurant: {
        opening: "¡Bienvenido! ¿Qué le sirvo?", openingTranslation: "Welcome! What can I get you?",
        hint: "Try: Tres tacos al pastor, por favor.", reply: "¿Con todo? ¿Cebolla y cilantro?", replyTranslation: "With everything? Onion and cilantro?",
        utterance: "Tres tacos al pastor, por favor.",
        phrases: [
          { text: "Con todo, por favor", pronunciation: "kon TOH-doh por fah-VOR", meaning: "With everything, please" },
          { text: "La cuenta, por favor", pronunciation: "lah KWEN-tah por fah-VOR", meaning: "The bill, please" },
        ],
        culture: { home: `${home} you tip 15–20%.`, here: "In Mexico a 10–15% tip is normal at restaurants.", action: "Leave about 10–15%; small change is fine at taco stands." },
        trapAlert: null,
      },
      market: {
        opening: "¡Pásele, pásele! ¿Qué va a llevar?", openingTranslation: "Come in, come in! What will you take?",
        hint: "Try: ¿Cuánto cuesta?", reply: "Son ciento cincuenta pesos.", replyTranslation: "It's one hundred fifty pesos.", utterance: "¿Cuánto cuesta?",
        phrases: [
          { text: "¿Cuánto cuesta?", pronunciation: "KWAN-toh KWES-tah", meaning: "How much does it cost?" },
          { text: "¿Me lo deja en menos?", pronunciation: "meh loh DEH-hah en MEH-nos", meaning: "Can you lower the price?" },
        ],
        culture: { home: "Canadian shops have fixed prices.", here: "Friendly bargaining is common at craft markets.", action: "Smile and ask politely for a small discount." },
        trapAlert: { title: "Unofficial taxis", advice: "Use app rides or official taxi stands, not taxis hailed on the street.", sourceUrl: "https://travel.gc.ca/destinations/mexico", sourceDate: "Mock source" },
      },
    },
  },
};

export const ALL_LANDMARKS: (CityLandmark & { city: CityId })[] = (Object.keys(CITY_CONFIG) as CityId[]).flatMap((city) =>
  CITY_CONFIG[city].landmarks.map((l) => ({ ...l, city })),
);
