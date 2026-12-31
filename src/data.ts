export const resumeX = -0.64;
type Item = {
  id: string;
  title: string;
  subtitle?: string;
  highlights?: string[];
  object: string;
  pos: [number, number, number];
  view: [number, number, number];
  intro: string;
  profile?: { role: string; employer: string; university: string; major: string; minor: string; focus: string };
  detail?: string;
  story?: [string, string][];
  youtube?: string;
  stack?: string[];
  media?: { src: string; alt: string; video?: boolean }[];
  links?: Record<string, string>;
  hidden?: boolean;
};
const linkedin = "https://www.linkedin.com/in/danielguller/";
export const entries: Item[] = (
  [
    {
      id: "finance",
      subtitle: "AI spending assistant that traces answers to individual transactions",
      highlights: [
        "Combined bank, credit card and Venmo transactions with cash expenses in one mobile dashboard.",
        "Automated imports through Tiller and used categorization rules to handle recurring purchases.",
        "Matched PDF receipts to transactions and split each purchase, including sales tax, across spending categories.",
      ],
      title: "Personal Finance Platform",
      object: "Coffee bill",
      pos: [-0.59, 1.06, 3],
      view: [0.12, 1.42, 0.86],
      intro: "“How much would I have spent last month without my NYC trip?” I built a platform that categorizes and reconciles thousands of transactions and breaks receipts down by item. Its AI assistant, WALL-Et, uses Gemini to interpret questions and Apps Script to calculate totals I can trace back to individual purchases.",
      story: [
        [
          "Making AI answers verifiable",
          "For the NYC question, Apps Script calculates two totals, one with all purchases and one without those tagged for the trip. I can open the difference to see exactly what WALL-Et excluded.",
        ],
        [
          "Preventing double counting",
          "The platform flags matching entries on both sides of a credit card payment for review. A split receipt replaces the original expense only when its line items add up to the full amount.",
        ],
      ],
      stack: ["JavaScript", "Google Apps Script", "Google Sheets", "Gemini"],
      youtube: "SFCuiqWZ1k8",
    },
    {
      id: "pairanoia",
      subtitle: "Real-time social deduction game with secret teams and private voting",
      title: "Pairanoia",
      highlights: [
        "Built a Cloudflare Workers backend that keeps phones in sync as players join a room, give clues and vote.",
        "Validated guesses and rejected duplicate ballots before calculating scores.",
        "Added automatic retries with increasing delays so disconnected players can reclaim their seats mid-round.",
      ],
      object: "Playing cards",
      pos: [-2.34, 1.03, 3.14],
      view: [0.42, 1.12, 0.81],
      intro: "In Pairanoia, you want exactly one person to understand your hint. I built a multiplayer social deduction game where players exchange verbal clues, identify secret teammates and uncover opposing teams using their phones. The server keeps ballots private, scores each round and synchronizes play.",
      story: [
        [
          "Keeping secret words private",
          "Everyone sees the same 16 words, but the server sends each phone only its own assignment. Even players who share a word have to find each other through clues. Votes stay private until the reveal.",
        ],
      ],
      stack: ["JavaScript", "Cloudflare Workers"],
      links: { "Play Pairanoia": "https://pairanoia.app/" },
    },
    {
      id: "loominary",
      title: "Loominary",
      subtitle: "Outfit recommendations using computer vision, weather and personal preferences",
      object: "Hoodie",
      pos: [-0.08, 1.35, 1.53],
      view: [0.16, 0.48, 1.55],
      intro: "A 60°F morning feels different to everyone. I built Loominary to turn clothing photos into a digital wardrobe using on-device computer vision. It recommends outfits from my closet based on the forecast and learns my preferences for warmth and style from swipe feedback.",
      stack: ["JavaScript", "IndexedDB", "Open-Meteo"],
      highlights: [
        "Used computer vision to isolate garments and estimate their category, color and warmth. Recognition runs offline on the device.",
        "Ranked outfits by forecast conditions, color compatibility and recent wear, with the option to lock a favorite piece.",
        "Built separate preference models for warmth and style so the app can learn why I rejected an outfit.",
      ],
      story: [
        [
          "Learning from feedback",
          "Marking an outfit “too cold” favors warmer layers in similar weather. Marking it “not my style” changes how Loominary ranks clothing combinations without changing my temperature preferences.",
        ],
      ],
      links: { "Try Loominary": "https://dangul960.github.io/Loominary/" },
    },
    {
      id: "halflife",
      subtitle: "Personalized caffeine tracking and bedtime forecasts",
      title: "HalfLife",
      object: "Coffee cup",
      pos: [0.53, 1.26, 2.8],
      view: [0.48, 0.83, 1.36],
      intro: "If I have another coffee now, how much caffeine could still be in my system at bedtime? I built HalfLife to forecast how much caffeine remains throughout the day based on what I drink, how long I sip it and my estimated caffeine half-life. It works offline, too.",
      stack: ["JavaScript", "Service Worker", "Progressive Web App"],
      links: { "Open HalfLife in a new tab": "https://dangul960.github.io/CaffeineTracker/" },
    },
    {
      id: "chess",
      subtitle: "Two physical chessboards synchronized over the internet in under 700 ms",
      highlights: [
        "Used 128 Hall-effect sensors across both boards to detect occupied squares and distinguish piece colors by magnetic polarity.",
        "Synchronized ESP32 controllers through an AWS-hosted REST API in under 700 milliseconds.",
        "Preserved the board position and turn across power outages so players could resume an interrupted game.",
        "Integrated Stockfish for practice games and hints on the physical board.",
      ],
      title: "Remote Chess System",
      object: "Chessboard",
      pos: [-3, 1.21, 0.84],
      view: [0.2, 1.55, 1.69],
      intro: "My team built two internet-connected chessboards that let people play remotely using physical pieces. I developed the state machine that reconstructs chess moves from magnetic sensor readings, including captures, pawn promotions and en passant.",
      story: [
        [
          "Recognizing en passant",
          "In a typical capture, the attacking piece lands on the captured piece’s square. In en passant, the captured pawn disappears from a different square. My state machine groups changes across all three squares into a single move.",
        ],
      ],
      stack: ["ESP32", "AWS", "REST", "Stockfish"],
      youtube: "C6McDaVWg1I",
    },
    {
      id: "rocket",
      subtitle: "Reusable high-power rocket flown to 2,500 feet",
      highlights: [
        "Designed an airframe over three feet tall to carry the motor, altimeter and parachute.",
        "Balanced structural strength, weight and stability when selecting the airframe shape and materials.",
        "Integrated an onboard altimeter that triggered parachute deployment in flight, allowing me to recover the rocket for reuse.",
      ],
      title: "Sozin I: Reusable High-Power Rocket",
      object: "Flight model",
      pos: [-2.08, 3.21, -2.9],
      view: [0.52, 0.13, 3.23],
      intro: "I designed, built and recovered Sozin I, a reusable high-power rocket that reached 2,500 feet on an H-class motor.",
      youtube: "DgkGnjE7YaQ",
    },
    {
      id: "pokemon",
      subtitle: "Collection tracking and AI recommendations across 30,000 products in Palantir Foundry",
      highlights: [
        "Built Foundry pipelines to standardize product records from sources with inconsistent formats.",
        "Linked purchases and trades to inventory so collectors can update their holdings directly from search results.",
        "Used Palantir AIP to answer questions about changes in a collection and recommend cards based on collecting goals.",
      ],
      title: "Pokémon Collection Analytics",
      object: "Poké Ball",
      pos: [2.04, 1.49, 1.11],
      view: [0.15, 0.65, 1.56],
      intro: "For this personal project, I used Palantir Foundry to turn roughly 30,000 Pokémon product records into a searchable catalog. Collectors can track purchases and trades, manage their inventories and ask an AI assistant which cards would help complete a set.",
      story: [
        [
          "Finding the next card",
          "If I trade away a card, it stays in the catalog but leaves my inventory. The assistant can use that difference, my collection history and the sets I want to finish to suggest what to look for next.",
        ],
      ],
      stack: ["Palantir Foundry", "AIP", "LLMs"],
      youtube: "-mIkK2fCvDU",
    },
    {
      id: "resume",
      title: "Résumé",
      object: "Daniel Guller",
      pos: [resumeX, 3.41, -3.32],
      view: [-0.58, 0.05, 2.57],
      intro: "Forward Deployed Software Engineer at Palantir Technologies",
      profile: {
        role: "Forward Deployed Software Engineer",
        employer: "Palantir Technologies",
        university: "University of Illinois Urbana-Champaign",
        major: "Computer Engineering (B.S.)",
        minor: "Materials Science",
        focus: "Nanotechnology & Electronic Materials",
      },
    },
    {
      id: "contact",
      title: "Contact",
      object: "Vintage telephone",
      pos: [3.84, 1.7, -1.39],
      view: [-0.42, 0.74, 1.9],
      intro: "Daniel Guller",
      links: {
        "dguller24@gmail.com": "mailto:dguller24@gmail.com",
        "(847) 948-0412": "tel:+18479480412",
        LinkedIn: linkedin,
      },
    },
    {
      id: "projects",
      title: "Projects",
      object: "Chalkboard",
      pos: [1.86, 3.41, -3.35],
      view: [0, 0.1, 3.7],
      intro: "Explore my projects.",
    },
  ] as Item[]
).filter((p) => !p.hidden);
