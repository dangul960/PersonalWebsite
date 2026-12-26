type Item = {
  id: string;
  title: string;
  object: string;
  pos: [number, number, number];
  view: [number, number, number];
  intro: string;
  detail?: string;
  story?: [string, string][];
  youtube?: string;
  stack?: string[];
  media?: { src: string; alt: string; video?: boolean }[];
  links?: Record<string, string>;
  hidden?: boolean;
};
const linkedin = "https://www.linkedin.com/in/guller-daniel/";
export const entries: Item[] = (
  [
    {
      id: "finance",
      title: "Personal Finance Hub & WALL-Et",
      object: "Coffee bill",
      pos: [-0.59, 1.06, 3],
      view: [0.12, 1.42, 0.86],
      intro:
        "WALL-Et is the AI assistant I built into Finance Hub. It uses Gemini to answer questions across my accounts, like “How much of this month’s increase came from my trip?”",
      story: [
        [
          "Tracking spending across accounts",
          "Tiller syncs balances and transactions to Google Sheets. My Apps Script workflow has processed thousands of transactions, with Gemini helping categorize purchases. Reconciliation checks flag discrepancies for review.",
        ],
        [
          "Splitting a receipt",
          "Finance Hub matches a PDF receipt to a transaction by merchant, date and amount. It splits the tax across items so groceries and household supplies can go into separate categories while still adding up to the original bill.",
        ],
        [
          "Comparing months",
          "I group the trip purchases and ask WALL-Et to compare both months with and without them. That shows how much my everyday spending changed.",
        ],
      ],
      stack: ["JavaScript", "Apps Script", "Sheets", "Gemini"],
      youtube: "cGE32wPnxe8",
    },
    {
      id: "halflife",
      title: "HalfLife",
      object: "Coffee cup",
      pos: [0.53, 1.26, 2.8],
      view: [0.48, 0.83, 1.36],
      intro:
        "Before I order another coffee, I use HalfLife to estimate how much caffeine could still be in my system at bedtime.",
      story: [
        [
          "Why timing matters",
          "A morning coffee and an evening coffee can contain the same dose. HalfLife uses the time of each drink to estimate how much caffeine I’ve absorbed and how much may remain at bedtime.",
        ],
        [
          "Trying a different schedule",
          "Log a drink, its caffeine content and the time you had it. Adjust bedtime or the estimated caffeine half-life to see how the prediction changes.",
        ],
      ],
      links: { "Open HalfLife in a new tab": "https://dangul960.github.io/CaffeineTracker/" },
    },
    {
      id: "chess",
      title: "Remote Chess System",
      object: "Chessboard",
      pos: [-3, 1.21, 0.84],
      view: [0.2, 1.55, 1.69],
      intro:
        "Stockfish provides an AI opponent and hints on two physical chessboards we built for our UIUC senior design project. Friends can also play each other and exchange messages over separate Wi-Fi networks.",
      story: [
        [
          "Detecting and syncing moves",
          "I built the move-validation logic for 128 Hall-effect sensors across two boards. Magnetic polarity identifies each piece’s color. A finite-state machine tracks lifts, placements and captures. The ESP32 boards sync moves through a REST API in under 700 milliseconds.",
        ],
        [
          "Demo highlights",
          "Watch en passant at 1:16. At 1:27, a board reconnects after losing power with its position and turn intact. Both boards show a pawn promotion at 1:46, and Stockfish finds a mating move at 2:07.",
        ],
      ],
      stack: ["ESP32", "AWS", "REST", "Stockfish"],
      youtube: "C6McDaVWg1I",
    },
    {
      id: "rocket",
      title: "Reusable High-Power Rocket",
      object: "Flight model",
      pos: [-2.08, 3.21, -2.9],
      view: [0.52, 0.13, 3.23],
      intro:
        "I designed, built and flew a reusable high-power rocket to 2,500 feet.",
      story: [
        [
          "Airframe design",
          "I refined the airframe’s shape and materials to improve stability and efficiency during ascent.",
        ],
        [
          "Recovery",
          "An onboard altimeter tracked altitude and guided parachute deployment so the rocket could land with its airframe intact.",
        ],
      ],
      youtube: "DgkGnjE7YaQ",
    },
    {
      id: "pokemon",
      title: "Pokémon Collection Analytics",
      object: "Poké Ball",
      pos: [2.04, 1.49, 1.11],
      view: [0.15, 0.65, 1.56],
      intro:
        "I built an AI assistant in Palantir Foundry that recommends Pokémon cards based on what collectors own and which sets they want to complete.",
      story: [
        [
          "A searchable catalog",
          "I standardized records for roughly 30,000 cards and products in Foundry. Collectors can filter the catalog, inspect individual cards and update their collections.",
        ],
        [
          "Personalized recommendations",
          "Collectors can ask how their holdings have changed or which cards to buy next. My AIP workflow uses their collection history and goals to suggest purchases.",
        ],
      ],
      stack: ["Palantir Foundry", "AIP", "LLMs"],
      youtube: "-mIkK2fCvDU",
    },
    {
      id: "resume",
      title: "Résumé",
      object: "Daniel Guller",
      pos: [-1.17, 3.41, -3.32],
      view: [-0.58, 0.05, 2.57],
      intro: "Forward Deployed Software Engineer at Palantir Technologies",
      story: [
        [
          "Current role", "Forward Deployed Software Engineer at Palantir Technologies"], [
          "Education",
          "B.S. in Computer Engineering, University of Illinois Urbana-Champaign\nMinor in Materials Science, focused on nanotechnology and electronics",
        ],
      ],
    },
    {
      id: "contact",
      title: "Contact",
      object: "Vintage telephone",
      pos: [3.68, 1.7, -1.39],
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
      intro: "Explore the five projects in the café.",
    },
  ] as Item[]
).filter((p) => !p.hidden);
