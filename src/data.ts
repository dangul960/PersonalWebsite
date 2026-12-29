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
      subtitle: "AI-powered financial intelligence and automation platform",
      highlights: [
        "Automated imports, categorization and reconciliation for thousands of transactions across bank accounts, credit cards and Venmo.",
        "Used Gemini to interpret questions and Apps Script to calculate totals that users can check against individual purchases.",
        "Matched PDF receipts to transactions and split each purchase and its sales tax across item categories."
      ],
      title: "Personal Finance Platform",
      object: "Coffee bill",
      pos: [-0.59, 1.06, 3],
      view: [0.12, 1.42, 0.86],
      intro:
        "“How much would I have spent last month without my NYC trip?” I built WALL-Et, a Gemini-powered assistant, to answer questions like this using my transaction history. It runs inside my Personal Finance Platform, a mobile dashboard that combines my bank accounts, credit cards, Venmo and cash expenses.",
      story: [
        ["Checking the answer", "For the NYC question, WALL-Et compares the month’s spending with and without purchases tagged for the trip. I can open the difference and see exactly which transactions it excluded."],
        ["Avoiding double counting", "Tiller syncs transactions to Google Sheets. When a credit card payment appears in two accounts, the platform flags the transfer for review. When I split a receipt, the line items replace the original expense and must add up to the receipt total."],
      ],
      stack: ["JavaScript", "Apps Script", "Sheets", "Gemini"],
      youtube: "SFCuiqWZ1k8",
    },
    {
      id: "pairanoia",
      subtitle: "Real-time multiplayer social deduction game",
      title: "Pairanoia: Party Game",
      highlights: [
        "Players create a room and invite friends with a link or QR code. Each device polls the server for changes so everyone follows the same round.",
        "The server sends each player only their assigned word and keeps votes private until the reveal. It rejects duplicate votes and checks each guess before scoring.",
        "If a connection drops, the app retries with increasing delays and restores the player’s seat. Inactive rooms and player sessions expire after six hours.",
      ],
      object: "Playing cards",
      pos: [-2.34, 1.03, 3.14],
      view: [0.42, 1.12, 0.81],
      intro: "In Pairanoia, you want exactly one person to understand your hint. Everyone sees the same 16 words, but only you and a possible partner know which one you drew. Give a hint out loud, listen to the others, then vote privately on who shares your word or whether you’re playing solo. Can you uncover the other teams and their words before they figure out yours?",
      links: { "Play Pairanoia": "https://pairanoia.app/" },
    },
    {
      id: "loominary",
      title: "Loominary",
      subtitle: "Weather-aware outfits that learn from each swipe",
      object: "Hoodie",
      pos: [-0.08, 1.35, 1.53],
      view: [0.16, 0.48, 1.55],
      intro: "A 60° morning feels different to everyone. I built Loominary to suggest outfits from my own closet and learn which layers actually keep me comfortable.",
      highlights: [
        "An on-device model separates clothing from the background of a photo. Loominary suggests a category, color, fabric and warmth rating that I can correct.",
        "The app checks the forecast and pairs pieces by warmth, color and recent wear. I can lock a favorite piece and swap the rest.",
        "Swipe left if the outfit feels too cold, right if it feels too hot, or down if the style is off. The next suggestion reflects that feedback."
      ],
      links: { "Try Loominary": "https://dangul960.github.io/Loominary/" },
    },
    {
      id: "halflife",
      subtitle: "Interactive caffeine metabolism modeling",
      title: "HalfLife",
      object: "Coffee cup",
      pos: [0.53, 1.26, 2.8],
      view: [0.48, 0.83, 1.36],
      intro:
        "HalfLife is a caffeine tracker I built to help me decide whether to have another coffee. It shows how much caffeine I’ve logged today, how much may be active now and how much could remain at bedtime.",
      links: { "Open HalfLife in a new tab": "https://dangul960.github.io/CaffeineTracker/" },
    },
    {
      id: "chess",
      subtitle: "Internet-connected hardware chess boards for remote play",
      highlights: [
        "Used 128 Hall-effect sensors across two boards to detect piece color and position.",
        "Built a state machine that interprets lifts and placements, including captures and special moves.",
        "Synchronized ESP32 boards through an AWS-hosted REST API in under 700 milliseconds."
      ],
      title: "Remote Chess System",
      object: "Chessboard",
      pos: [-3, 1.21, 0.84],
      view: [0.2, 1.55, 1.69],
      intro:
        "We built two physical chessboards that let friends play and exchange messages from different locations. Each player uses real pieces on their own board. The boards share moves over Wi-Fi, and a player who loses power can rejoin the game with the position and turn intact.",
      story: [
        [
          "Reading a move",
          "For our senior design project at the University of Illinois, I built the logic that turns a sequence of lifts and placements into a move. Across the two boards, 128 Hall-effect sensors detect magnets in the pieces. Magnetic polarity tells the system which color occupies each square.",
        ],
        [
          "Keeping both boards in sync",
          "The ESP32 controllers exchange moves through a REST API in under 700 milliseconds. Both boards stay in sync through pawn promotion and en passant. In en passant, the system has to remove a captured pawn from a square the attacking pawn never lands on.",
        ],
        [
          "Practicing with Stockfish",
          "Players can face Stockfish on the physical board or ask for a hint during a game. The demo shows how the engine can spot a checkmate and suggest the winning move.",
        ],
      ],
      stack: ["ESP32", "AWS", "REST", "Stockfish"],
      youtube: "C6McDaVWg1I",
    },
    {
      id: "rocket",
      subtitle: "Reusable high-power rocket",
      highlights: [
        "Designed the airframe around launch loads, flight stability and space for recovery hardware.",
        "Integrated the altimeter and parachute into the airframe for automatic recovery.",
        "Flight-tested the rocket to 2,500 feet and recovered it for reuse."
      ],
      title: "Sozin I: Reusable High-Power Rocket",
      object: "Flight model",
      pos: [-2.08, 3.21, -2.9],
      view: [0.52, 0.13, 3.23],
      intro:
        "I designed and built Sozin I, a reusable rocket that stands over three feet tall. An H-class motor powered its flight to 2,500 feet, and an onboard altimeter triggered parachute deployment for recovery.",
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
      subtitle: "Foundry and AIP analytics across 30,000 Pokémon products",
      highlights: [
        "Standardized roughly 30,000 product records in Foundry so collectors can compare cards across sets.",
        "Connected a searchable catalog to each collector’s inventory, including purchases and trades.",
        "Used AIP to suggest cards based on collection history and gaps in a set."
      ],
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
      intro: "Explore the six projects in the café.",
    },
  ] as Item[]
).filter((p) => !p.hidden);
