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
export const entries: Item[] = (
  [
    {
      id: "finance",
      title: "Personal Finance Hub & WALL-Et",
      object: "Coffee bill",
      pos: [-0.59, 1.06, 3],
      view: [0.12, 1.42, 0.86],
      intro:
        "A single ledger for card purchases, transfers and cash. WALL-Et answers questions like “How much did I spend on dining outside my trip?”",
      detail:
        "A receipt can match an existing transaction by merchant, date and amount. Splitting tax across individual items keeps category totals accurate even when one purchase spans several categories.",
      stack: ["Google Sheets", "Apps Script", "Gemini"],
    },
    {
      id: "halflife",
      title: "HalfLife",
      object: "Coffee cup",
      pos: [0.53, 1.26, 2.8],
      view: [0.48, 0.83, 1.36],
      intro:
        "What will be left of this coffee by bedtime? HalfLife uses the time and caffeine content of each drink to estimate how much caffeine remains.",
      links: { GitHub: "https://github.com/dangul960/CaffeineTracker" },
    },
    {
      id: "software",
      title: "Software engineering",
      object: "Laptop",
      pos: [3.05, 1.52, 1.12],
      view: [-0.5, 0.63, 2],
      intro:
        "Two tools I built for daily use, from tracking expenses to choosing when to have coffee.",
      links: { HalfLife: "#halflife", "Finance Hub": "#finance" },
    },
    {
      id: "rocket",
      title: "Rocketry & avionics",
      object: "Model rocket",
      pos: [-0.96, 2.84, -2.9],
      view: [0.35, 0.25, 2.95],
      intro:
        "My work with the Illinois Space Society centered on avionics for a two-stage rocket.",
      detail: "Flight photographs and engineering notes are pending.",
    },
    {
      id: "hardware",
      title: "Hardware & embedded systems",
      object: "Circuit board",
      pos: [2.27, 1.16, 1.82],
      view: [-0.25, 1.3, 1],
      intro: "Project notes pending • Embedded systems and circuit design.",
    },
    {
      id: "chess",
      title: "Algorithms & programming",
      object: "Chessboard",
      pos: [-3, 1.21, 0.84],
      view: [0.2, 1.7, 1.65],
      intro: "Project notes pending • Programming and algorithms.",
    },
    {
      id: "shelf",
      title: "More projects",
      object: "Bookshelf",
      pos: [-2.4, 1.97, -2.94],
      view: [0.65, 0.2, 4],
      intro:
        "This shelf has room for future builds. Browse the current collection below.",
      links: { "All projects": "#projects" },
    },
    {
      id: "about",
      title: "About me",
      object: "Notebook",
      pos: [-1.48, 1.06, 2.54],
      view: [0.1, 1.4, 1.35],
      intro:
        "I’m Danny Guller. I studied computer engineering at the University of Illinois Urbana-Champaign, with a minor in materials science and engineering. I like building tools I can use every day and electronics that fly.",
    },
    {
      id: "resume",
      title: "Résumé",
      object: "Framed résumé",
      pos: [4.08, 2.84, -3.32],
      view: [-0.58, 0.05, 2.57],
      intro:
        "My engineering experience spans application development at Palantir and hardware testing and automation at SpaceX.",
      detail:
        "Python · C · SQL · JavaScript · React · KiCad. A downloadable résumé is pending.",
    },
    {
      id: "contact",
      title: "Contact",
      object: "Vintage telephone",
      pos: [3.68, 1.7, -1.39],
      view: [-0.42, 0.74, 1.9],
      intro: "Find me on GitHub. Email and LinkedIn links are pending.",
      links: { GitHub: "https://github.com/dangul960" },
    },
    {
      id: "projects",
      title: "Projects",
      object: "Chalkboard",
      pos: [1.32, 2.94, -3.35],
      view: [0, 0.1, 3.7],
      intro: "Select a project to take a closer look.",
    },
  ] as Item[]
).filter((p: Item) => !p.hidden);
