type Item = {
  id: string;
  title: string;
  object: string;
  pos: [number, number, number];
  view: [number, number, number];
  intro: string;
  detail?: string;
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
        "How much of a spending increase came from a single trip? I built a mobile dashboard that brings accounts together, groups purchases and lets me ask WALL-Et questions about the numbers.",
      detail:
        "My pipeline has processed over 1,300 transactions. Tiller syncs balances and purchases into Sheets. Apps Script and Gemini categorize transactions, and reconciliation checks flag discrepancies. A PDF receipt can match a purchase and split its tax across individual items, so one bill can count toward several categories.",
      stack: ["JavaScript", "Apps Script", "Sheets", "Gemini"],
      links: { "Watch the Finance Hub tour": "https://youtu.be/cGE32wPnxe8" },
    },
    {
      id: "halflife",
      title: "HalfLife",
      object: "Coffee cup",
      pos: [0.53, 1.26, 2.8],
      view: [0.48, 0.83, 1.36],
      intro:
        "If I order another coffee now, how much caffeine might still be in my system at bedtime? I built HalfLife to answer that question before I order.",
      detail:
        "Log a drink, its caffeine content and when you had it. The daily total tells you how much you consumed. The estimate accounts for timing, absorption and metabolism, so two days with the same total can look very different at bedtime. You can adjust your bedtime and profile in Settings.",
      links: { "Try HalfLife": "https://dangul960.github.io/CaffeineTracker/" },
    },
    {
      id: "chess",
      title: "Remote Chess System",
      object: "Chessboard",
      pos: [-3, 1.21, 0.84],
      view: [0.2, 1.55, 1.69],
      intro:
        "Our UIUC senior design team built two physical chessboards that let friends play across different Wi-Fi networks. Players move real pieces, exchange messages and can ask Stockfish for a hint or play against it.",
      detail:
        "I designed the move-validation logic and synchronized sensing across 128 Hall-effect sensors. Magnetic polarity distinguishes sides. Our ESP32 boards sync moves through a REST API in under 700 ms. The demo shows en passant, pawn promotion and a board recovering the correct position and side after a power loss.",
      stack: ["ESP32", "AWS", "REST", "Stockfish"],
      links: {
        "Watch the boards play": "https://youtu.be/C6McDaVWg1I",
        "See the power-loss test · 1:27": "https://youtu.be/C6McDaVWg1I?t=87",
      },
    },
    {
      id: "rocket",
      title: "Reusable High-Power Rocket",
      object: "Flight model",
      pos: [-1.45, 3.21, -2.9],
      view: [0.52, 0.13, 3.23],
      intro:
        "I designed, built and flight-tested a reusable high-power rocket that reached 2,500 feet. An onboard altimeter guided parachute deployment for recovery.",
      detail:
        "I iterated on materials and geometry to improve flight stability and efficiency. Recovery shaped the design from the start because the same airframe had to survive the return trip.",
      links: { "Watch the launch": "https://youtube.com/shorts/DgkGnjE7YaQ" },
    },
    {
      id: "pokemon",
      title: "Pokémon Collection Analytics",
      object: "Poké Ball",
      pos: [2.56, 1.49, 1.5],
      view: [0.15, 0.65, 1.56],
      intro:
        "I turned roughly 30,000 Pokémon card and product records into a searchable collection. Collectors can filter the catalog, inspect individual products and add or remove items as their collection changes.",
      detail:
        "I built Foundry pipelines to clean inconsistent records and standardize product metadata. The dashboard uses that same data for conversational questions about collection trends. An AIP workflow considers a collector’s history and goals when recommending what to buy next.",
      stack: ["Palantir Foundry", "AIP", "LLMs"],
      links: { "Watch the collection demo": "https://youtu.be/-mIkK2fCvDU" },
    },
    {
      id: "about",
      title: "Daniel Guller",
      object: "Field notes",
      pos: [-1.48, 1.06, 2.68],
      view: [0.1, 1.4, 1.35],
      intro:
        "I’m a computer engineer who likes building things I can use, from a coffee tracker to chessboards that connect across cities. I studied computer engineering at the University of Illinois Urbana-Champaign and minored in materials science, focusing on nanotechnology and electronics.",
      detail:
        "I’m fluent in Russian. From 2018 to 2026, I also ran an SAT and math tutoring business that served more than 200 students.",
      links: { Résumé: "#resume", LinkedIn: linkedin },
    },
    {
      id: "resume",
      title: "Résumé",
      object: "Daniel Guller",
      pos: [4.08, 2.84, -3.32],
      view: [-0.58, 0.05, 2.57],
      intro:
        "I’m a Forward Deployed Software Engineer at Palantir. I work directly with users to design Foundry applications for daily decisions. One workflow went from days to minutes, a reduction of more than 90%.",
      detail:
        "At Northrop Grumman, I automated sensor data processing during my software internship, cutting processing time by about 80%. I returned as a hardware engineering intern and wrote verification plans for more than 20 circuit card assemblies.",
      links: {
        "Open résumé (PDF)": "./Daniel-Guller-Resume.pdf",
        LinkedIn: linkedin,
      },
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
        GitHub: "https://github.com/dangul960",
      },
    },
    {
      id: "projects",
      title: "Projects",
      object: "Chalkboard",
      pos: [1.32, 2.94, -3.35],
      view: [0, 0.1, 3.7],
      intro: "Explore the five projects in the café.",
    },
  ] as Item[]
).filter((p) => !p.hidden);
