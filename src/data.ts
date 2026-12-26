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
        "How much of a spending increase came from a single trip? I built a mobile dashboard that brings accounts together, groups purchases and lets me ask WALL-Et questions about the numbers.",
      story: [
        [
          "From balances to purchases",
          "Tiller brings transactions and account balances into Google Sheets. My Apps Script pipeline has processed over 1,300 transactions. Gemini helps categorize purchases, and reconciliation checks flag discrepancies for review.",
        ],
        [
          "One receipt, several categories",
          "A single store visit might cover groceries and household supplies. Finance Hub reads the PDF, matches the merchant, date and amount to a transaction, then allocates tax across individual items. The category totals still add up to the original bill.",
        ],
        [
          "Explaining a spending change",
          "I can group purchases from a trip, compare months and ask WALL-Et how the comparison changes if I leave that trip out.",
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
        "If I order another coffee now, how much caffeine might still be in my system at bedtime? I built HalfLife to answer that question before I order.",
      story: [
        [
          "The same dose, hours apart",
          "A coffee at breakfast and one after dinner can add the same amount to a daily total. HalfLife uses the time of each drink to estimate how much caffeine has been absorbed and how much may remain at bedtime.",
        ],
        [
          "Planning the next cup",
          "I log the drink name, caffeine in milligrams and time consumed. Changing the bedtime and metabolism settings lets me see how those assumptions affect the estimate. It’s a planning tool, not a measurement of caffeine in the body.",
        ],
      ],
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
      story: [
        [
          "How a board reads a move",
          "I designed the move-validation logic around 128 Hall-effect sensors across two boards. Magnetic polarity distinguishes white from black. A finite-state machine interprets the sequence of pieces lifted and placed, including captures. The ESP32 boards synchronize moves through a REST API in under 700 milliseconds.",
        ],
        [
          "What to watch for",
          "At 1:16, en passant removes a pawn from a square the capturing piece never lands on. At 1:27, a board loses power and rejoins on the correct side with the position intact. At 1:46, both boards reflect a pawn promotion. At 2:07, Stockfish finds a mating move.",
        ],
      ],
      stack: ["ESP32", "AWS", "REST", "Stockfish"],
      youtube: "C6McDaVWg1I",
    },
    {
      id: "rocket",
      title: "Reusable High-Power Rocket",
      object: "Flight model",
      pos: [-1.45, 3.21, -2.9],
      view: [0.52, 0.13, 3.23],
      intro:
        "I designed, built and flight-tested a reusable high-power rocket that reached 2,500 feet. An onboard altimeter guided parachute deployment for recovery.",
      story: [
        [
          "Designing for the ascent",
          "I iterated on the materials and shape of the airframe to improve stability and flight efficiency. The flight test took the rocket to 2,500 feet, just under half a mile.",
        ],
        [
          "Bringing the airframe back",
          "Reusability made recovery part of the design. The onboard altimeter tracked altitude and guided parachute deployment. That gave the rocket a way to slow its descent and return with the airframe intact.",
        ],
      ],
      youtube: "DgkGnjE7YaQ",
    },
    {
      id: "pokemon",
      title: "Pokémon Collection Analytics",
      object: "Poké Ball",
      pos: [2.56, 1.49, 1.5],
      view: [0.15, 0.65, 1.56],
      intro:
        "I turned roughly 30,000 Pokémon card and product records into a searchable collection. Collectors can filter the catalog, inspect individual products and add or remove items as their collection changes.",
      story: [
        [
          "Making the catalog searchable",
          "The source records used inconsistent formats. I built Foundry pipelines to clean them, standardize the schema and organize the product metadata. A collector can filter the dashboard, open a product and add or remove it from their collection.",
        ],
        [
          "Recommendations grounded in the collection",
          "A collector looking to finish a set has a different goal from someone exploring a new one. My AIP workflow uses individual history and goals to suggest purchases. A conversational interface lets collectors ask questions about what they own and how their collection is changing.",
        ],
      ],
      stack: ["Palantir Foundry", "AIP", "LLMs"],
      youtube: "-mIkK2fCvDU",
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
