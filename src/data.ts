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
        "I built Finance Hub to see where my money goes across bank accounts, credit cards, Venmo and cash. From my phone, I can track net worth, compare two months of spending and drill down from a category total to the purchases behind it.",
      story: [
        [
          "Keeping the numbers accurate",
          "Tiller syncs balances and transactions to Google Sheets. My Apps Script workflow has processed thousands of transactions. It checks for duplicates and flags possible transfers so a credit card payment doesn’t count as a second purchase. I can review uncertain matches and correct categories in bulk.",
        ],
        [
          "From a receipt to individual purchases",
          "A single store visit might include groceries and cleaning supplies. I upload the PDF from my phone, and Finance Hub matches it to a transaction by merchant, date and amount. It assigns each item to a category, distributes the tax and checks that the items add up to the bill.",
        ],
        [
          "Asking WALL-Et about spending",
          "WALL-Et is the AI assistant I built into Finance Hub. Gemini helps categorize purchases and interpret questions like “How much more did I spend this month, and how much of that was my trip?” WALL-Et compares both months with and without the purchases I grouped for the trip, so I can see whether my everyday spending changed.",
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
        "HalfLife is a caffeine tracker I built to help me decide whether to have another coffee. It shows how much caffeine I’ve logged today, how much may be active now and how much could remain at bedtime.",
      story: [
        [
          "Why drink timing matters",
          "Two days can have the same caffeine total and very different bedtime estimates. HalfLife uses the time and dose of each drink to model absorption and how slowly caffeine leaves the body. The estimate changes throughout the day, even between drinks.",
        ],
        [
          "Try it in the tracker",
          "Choose a preset or enter a custom drink, its caffeine content in milligrams and the time you had it. Try moving the same coffee from breakfast to late afternoon and compare the bedtime estimates. You can adjust your bedtime and assumed caffeine half-life in Settings or use the calendar to revisit earlier days.",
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
        "For our senior design project at the University of Illinois, we built two physical chessboards for people playing miles apart. Players move real pieces, follow the same game over separate Wi-Fi networks and exchange messages. If a board loses power, it can rejoin with the position and turn intact.",
      story: [
        [
          "How the board recognizes a capture",
          "A capture involves lifting two pieces and putting one back. I designed a state machine that interprets those events as a single move. Across both boards, 128 Hall-effect sensors detect magnets in the pieces. Polarity distinguishes white from black, and analog-to-digital converters turn sensor readings into values the ESP32 controllers can process.",
        ],
        [
          "Remote play and solo practice",
          "The boards exchange moves through a REST API in under 700 milliseconds. For solo practice, players can face Stockfish on the same physical board or request a hint to explore a position.",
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
        "I designed, built and flight-tested a reusable high-power rocket that reached 2,500 feet. The flight had two goals. The rocket needed to stay stable on the way up and return gently enough to protect the airframe for another launch.",
      story: [
        [
          "Balancing strength and weight",
          "The airframe had to withstand launch and landing while carrying the recovery hardware. I refined its shape and material choices with those loads in mind, paying particular attention to stability and efficiency during ascent.",
        ],
        [
          "From ascent to recovery",
          "An onboard altimeter tracked the rocket’s altitude and guided parachute deployment. Once the canopy opened, the added drag slowed the descent. That made the recovery system as important to reusability as the structure itself.",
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
        "I built a dashboard for Pokémon collectors to search roughly 30,000 cards and products, keep track of what they own and plan their next purchase. A collector working on a set can narrow the catalog, inspect individual cards and update their collection in the same view.",
      story: [
        [
          "Connecting the catalog to a collection",
          "The source records used different formats, which made products difficult to compare. I built data pipelines in Palantir Foundry to standardize the records and power the dashboard. Collectors can add a new find or remove a card after a trade while keeping the full catalog available to search.",
        ],
        [
          "Finding the next card",
          "I used Foundry’s Artificial Intelligence Platform (AIP) to build an assistant that answers questions about the collection. A collector can ask how their holdings have changed or what to look for next. The assistant uses their history and goals to tailor suggestions, such as cards that would help finish a set.",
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
