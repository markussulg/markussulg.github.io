// ============================================================
//  SITE CONTENT: edit this file to update the site.
//  Adding a project = copying one block in PROJECTS and editing it.
// ============================================================

const PROFILE = {
  name: "Markus Sulg",
  role: "Applied AI engineer",
  location: "Tartu, Estonia",
  intro:
    "I build working software that solves real, messy problems, use AI assistants to build it fast, and can explain it to people.",
  email: "markus7sulg@gmail.com",
  github: "https://github.com/markussulg",
  linkedin: "https://www.linkedin.com/in/markussulg/",
  cv: "assets/cv.pdf",
};

// ------------------------------------------------------------
// PROJECTS
//   status:     "shipped" | "active" | "planned"
//   featured:   true on ONE project puts it in the big spotlight at the top.
//   media:      { type: "image", src: "assets/..." }
//               { type: "video", src: "assets/clip.mp4", poster: "assets/..." }
//               { type: "youtube", id: "VIDEO_ID", start: 61, credit: "..." }
//               Leave out until you have one; a clean placeholder is shown.
//   highlights: [["Short label", "what you did"], ...]
//   links:      { store, demo, code, writeup, video, site }
//   demo:       name of a demo in js/demos.js. It runs inside the opened card.
//   result:     only a real, measured outcome. Leave "" until you have one.
// ------------------------------------------------------------
const PROJECTS = [
  {
    id: "bootstrap-island",
    featured: true,
    title: "Bootstrap Island",
    status: "shipped",
    year: "2023–2026",
    oneLiner:
      "A VR survival game by Maru VR, released on Steam. As a game systems engineer I built core gameplay systems: construction, creature AI and humanoid AI.",
    highlights: [
      ["Construction system:", "modular VR building from scratch, with build stages, physics attachment for wood, cordage and palm leaf, and tool-hit detection."],
      ["Wildlife AI:", "behaviour for apes, reptiles and flying threats, with day/night states and boss encounters."],
      ["Humanoid AI:", "a 5-tier tribal reputation system that changes how characters move and behave, plus combat and ranged weapons."],
      ["Engine work:", "extended the world spawning framework, profiled performance and fixed bugs across the codebase for VR stability."],
    ],
    tags: ["Unreal Engine", "C++", "Blueprints", "VR", "Gameplay AI"],
    links: { store: "https://store.steampowered.com/app/1942110/Bootstrap_Island/" },
    media: {
      type: "youtube",
      id: "KSomvTkmJlU",
      start: 61,
      title: "Bootstrap Island launch trailer",
      credit:
        "Video: Bootstrap Island launch trailer © Maru VR, shown from the official YouTube channel. My systems appear from 1:01.",
    },
  },
  {
    id: "our-game",
    title: "Our game",
    status: "active",
    year: "2026–",
    oneLiner: "A game built by two people: an artist and me, developing with AI coding assistants.",
    problem: "How fast can a two-person team ship a playable game when one of them works with AI assistants?",
    approach: "Small vertical slices, an AI-assisted workflow I document in a dev log, and early playtests.",
    goal: "A playable build by mid-March 2027, tested by 10 players.",
    result: "",
    tags: ["Game dev", "AI-assisted development"],
    links: { writeup: "posts/how-i-build-a-game-with-ai.html" },
  },
  {
    id: "vr-construction",
    title: "Modular VR construction system",
    status: "shipped",
    year: "Bootstrap Island",
    oneLiner: "Building shelters with your hands in VR, designed so new buildable objects are quick to add.",
    problem: "Building in VR has to feel physical and stay robust, and designers need to add new objects without new code.",
    approach:
      "Sequential build stages, physics attachment logic per material (wood, cordage, palm leaf) and modular tool-hit detection, all built from scratch.",
    result: "Shipped in Bootstrap Island on Steam",
    tags: ["Unreal Engine", "VR interaction", "Physics", "Modular design"],
    links: {},
  },
  {
    id: "creature-ai",
    title: "Creature and humanoid AI",
    status: "shipped",
    year: "Bootstrap Island",
    oneLiner: "Animals and tribes that react to the player, the time of day and your reputation.",
    highlights: [
      ["Flying bat AI:", "built from scratch as a freelancer, with physics-based movement and state logic, starting with no Unreal production experience."],
      ["Wildlife:", "owned the pipeline from raw assets to behaviour logic for apes, reptiles and flying threats, including bosses."],
      ["Tribes:", "a 5-tier reputation system with local and global metrics that drives how humanoids behave toward you."],
    ],
    result: "Shipped in Bootstrap Island on Steam",
    tags: ["Behaviour trees", "State machines", "EQS", "Pathfinding"],
    links: {},
  },
  {
    id: "blastronaut",
    title: "Blastronaut",
    status: "shipped",
    year: "2023",
    oneLiner: "A commercial Steam game by Perfoon Games, where I worked on combat, progression and construction.",
    highlights: [
      ["Combat:", "a complete wave-based combat system."],
      ["Progression:", "introductory story progression and an achievements framework built from scratch."],
      ["Construction:", "integrated and scaled a modular construction framework into the game."],
    ],
    tags: ["Game systems", "Progression", "Steam"],
    links: {},
  },
  {
    id: "art-index",
    title: "Estonian Art Index data pipelines",
    status: "shipped",
    year: "2022–2023",
    oneLiner: "Python pipelines and visualisations of historical art auction data at Kanvas.ai.",
    problem: "Turning scattered historical auction records into a market index people can read.",
    approach:
      "Backend pipelines in Python to collect, clean and structure the data, plus multi-variable graphs that show how art valuations change.",
    tags: ["Python", "Data pipelines", "Data visualisation"],
    links: {},
  },
  {
    id: "economy-optimiser",
    title: "Game economy optimiser",
    status: "planned",
    year: "2027",
    oneLiner: "A simulation that finds a better long-term strategy than the obvious one.",
    problem: "The default 'buy every upgrade you can afford' strategy is rarely the best one.",
    approach: "Simulate the economy, then search for the strategy that ends with the most resources.",
    goal: "Beat the default strategy by a measurable margin, and explain why.",
    tags: ["Python", "Simulation", "Optimisation"],
    links: {},
    demo: "economy",
    demoNote: "Early concept demo running in your browser.",
  },
  {
    id: "doc-assistant",
    title: "Document assistant with tests",
    status: "planned",
    year: "2027",
    oneLiner: "An LLM with retrieval over real documents, checked against a fixed test set.",
    problem: "Answers from internal documents that people can actually trust.",
    approach: "Retrieval plus an LLM, measured on 30–50 test questions instead of 'it seems to work'.",
    goal: "A reported accuracy number and a list of the failure cases.",
    tags: ["Python", "LLM", "Retrieval", "Evaluation"],
    links: {},
  },
];

// Writing, newest first.
const POSTS = [
  {
    title: "How I build a game with AI assistants",
    date: "Dec 2026",
    summary: "What Codex, Gemini and Claude are good and bad at in real game development.",
    url: "posts/how-i-build-a-game-with-ai.html",
    draft: true,
  },
];

const ABOUT = [
  "For three years I was a game systems engineer at Maru VR, building construction, creature AI and humanoid AI systems for the VR survival game Bootstrap Island. Before that I built combat and progression systems for Blastronaut at Perfoon Games, and Python data pipelines for the Estonian Art Index at Kanvas.ai.",
  "I graduated cum laude in computer science from the University of Tartu and I'm now studying data science at master's level. These days I build software with AI assistants: fast, tested, and aimed at problems people actually have.",
  "What I enjoy most is finding the solution that's clearly better than the default path, and then explaining it so other people get excited about it too.",
];
