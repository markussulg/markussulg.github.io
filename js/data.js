// ============================================================
//  SITE CONTENT: edit this file to update the site.
//  Adding a project = copying one block in PROJECTS and editing it.
//  Empty links ("") are hidden on the page, so placeholders are safe.
// ============================================================

const PROFILE = {
  name: "Markus Sulg",
  role: "Game systems engineer",
  location: "Tartu, Estonia",
  photo: "assets/images/stickers/vr.webp",   // the starting portrait (matches the default sticker)
  hello: "Hi, I'm Markus 👋",
  headline: "I make software feel alive.",
  // Smaller line under the headline.
  dream: "Kid me wanted to be an inventor. I'm getting there.",
  sub: "Game systems engineer from Tartu. Three years bringing a VR island to life. Now building my own games and tools.",
  // Labels around the photo. Visitors can drag them; a click shows the photo, if there is one.
  // photo: a square picture in assets/images/stickers/, caption: a short line shown under it.
  stickers: [
    // Technical skills first; the photo can show the work itself.
    // default: true marks the sticker whose photo is the portrait when the page loads.
    { text: "VR systems", photo: "assets/images/stickers/vr.webp", caption: "Testing a VR build", default: true },
    { text: "Creature AI", photo: "assets/images/stickers/dog.webp", caption: "Field research on a real creature" },
    { text: "Unreal · Unity · Godot", photo: "assets/images/stickers/engines.webp", caption: "Which engine this time?" },
    { text: "Systems design", photo: "assets/images/stickers/systems-thinking.webp", caption: "Thinking in systems" },
    { text: "Data science", photo: "assets/images/stickers/data-science.webp", caption: "Me, data, model, results, repeat" },
    { text: "AI-assisted dev", photo: "assets/images/stickers/ai-friends.webp", caption: "Me and my AI teammates" },
    { text: "Game jams", photo: "assets/images/stickers/first-game-event.webp", caption: "My first game event, 2019" },
    { text: "5+ startups", photo: "", caption: "" },
    // A little personality
    { text: "Events", photo: "assets/images/stickers/startups-digit.webp", caption: "Volunteering at Digit" },
    { text: "Culture", photo: "assets/images/stickers/folk.webp", caption: "In my Estonian folk costume" },
  ],




  // Contact section. Empty values are hidden.
  contactText:
    "Want to make something together, talk about a role, or just say hi? I'm happiest with a real conversation, so message me.",
  email: "markus7sulg@gmail.com",
  discord: "https://discord.com/users/216925224027815936",
  linkedin: "https://www.linkedin.com/in/markussulg/",
  github: "https://github.com/markussulg",
  cv: "assets/docs/cv.pdf",
};

// Groups in the Work section, in display order.
const GROUPS = [
  // theme: the colour of the group's band (peach, mint, sky, lilac, butter, rose)
  // style: "wip" draws its cards as work in progress
  { id: "pro", title: "Professional", hint: "Shipped games and client work.", theme: "sky", icon: "vr" },
  { id: "data", title: "Data and machine learning", hint: "Models, pipelines and dashboards on real data.", theme: "mint", icon: "chart" },
  { id: "now", title: "Building now", hint: "Work in progress. These cards fill in as I go.", theme: "butter", icon: "hammer", style: "wip" },
  // Game jams have their own section further down (see the game-jams project).
];

// ------------------------------------------------------------
// PROJECTS
//   group:      one of the GROUPS ids above
//   status:     "shipped" | "active" | "planned"
//   featured:   true on ONE project puts it in the big spotlight at the top.
//   cover:      { color, icon } picture on the card when there's no image yet.
//               colors: peach, mint, sky, lilac, butter, rose, red
//               icons:  vr, shield, hammer, critter, bolt, tree, sparkle, chart, controller, pen, timer, chat
//   media:      { type: "image", src: "assets/...", alt, credit, scroll: true }
//               { type: "video", src: "assets/clip.mp4", poster: "assets/..." }
//               { type: "youtube", id: "VIDEO_ID", start: 61, credit: "..." }
//   highlights: [["Short label", "what you did"], ...]
//   games:      [{ title, blurb, url }]  playable games list (url "" = coming soon)
//   links:      { store, demo, code, writeup, video, site, itch }
//   demo:       name of a demo in js/demos.js. It runs inside the opened card.
//   result:     only a real, measured outcome. Leave "" until you have one.
// ------------------------------------------------------------
const PROJECTS = [
  // ---------------- Professional ----------------
  {
    id: "bootstrap-island",
    cover: { color: "sky", icon: "vr" },
    group: "pro",
    featured: true,
    title: "Bootstrap Island",
    status: "shipped",
    year: "2023–2026",
    oneLiner: "A VR survival game by Maru VR on Steam. I spent three years building its construction, creatures and AI.",
    // Clickable timestamps: each one plays the trailer from that moment.
    chapters: [
      { label: "Critter", t: 22 },
      { label: "Creatures", t: 61 },
      { label: "Construction system", t: 70 },
      { label: "More creatures", t: 80 },
    ],
    chaptersNote: "More of my creatures turn up throughout.",
    tags: ["Unreal Engine", "C++", "VR", "Gameplay AI"],
    links: { store: "https://store.steampowered.com/app/1942110/Bootstrap_Island/" },
    media: {
      type: "youtube",
      id: "KSomvTkmJlU",
      start: 22,
      title: "Bootstrap Island launch trailer",
      credit:
        "Video: Bootstrap Island launch trailer © Maru VR, from the official YouTube channel.",
    },
  },
  {
    // Kept general on purpose until Maru VR confirms what can be shared.
    id: "vr-training",
    cover: { color: "rose", icon: "shield" },
    group: "pro",
    title: "VR training simulator for emergency services",
    status: "shipped",
    year: "Client project",
    oneLiner: "Training software for real professionals, built at Maru VR for a client.",
    highlights: [["Details coming:", "I'm checking with Maru VR what I can share about this project."]],
    tags: ["VR", "Training simulation", "Unreal Engine"],
    links: {},
  },
  {
    id: "vr-construction",
    cover: { color: "peach", icon: "hammer" },
    group: "pro",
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
    cover: { color: "mint", icon: "critter" },
    group: "pro",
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
    cover: { color: "lilac", icon: "bolt" },
    group: "pro",
    title: "Blastronaut",
    status: "shipped",
    year: "2023",
    oneLiner: "A commercial Steam game by Perfoon Games, where I worked on combat, progression and construction.",
    highlights: [
      ["Combat:", "a complete wave-based combat system."],
      ["Progression:", "introductory story progression and an achievements framework built from scratch."],
      ["Construction:", "integrated and scaled a modular construction framework into the game."],
      ["Bachelor's thesis:", "my thesis work on the game's automation building, shown in the clip."],
    ],
    media: {
      type: "video",
      src: "assets/video/blastronaut-automation.mp4",
      poster: "assets/images/blastronaut-automation.webp",
      credit: "Automation building in Blastronaut by Perfoon Games, from my thesis work.",
    },
    tags: ["Game systems", "Progression", "Steam"],
    links: {},
  },

  // ---------------- Data and machine learning ----------------
  {
    id: "forest-types",
    cover: { color: "mint", icon: "tree" },
    group: "data",
    title: "Estonian forest types: monitoring and prediction",
    status: "shipped",
    year: "ML course project",
    oneLiner: "A machine learning model that predicts the forest type of Estonian forest stands, trained on real national data.",
    problem: "Predict forest types at national scale, using every forest stand recorded since 2022: about 700,000 stands.",
    approach: "A team project for a machine learning course: data preparation, a simpler baseline task, then a model for the full task.",
    result: "79.4% test accuracy on the full task. On the simpler baseline task we raised accuracy from 87% to over 94%.",
    tags: ["Python", "Machine learning", "Real-world data"],
    links: { code: "https://github.com/pashkin243/masinoppe-projekt-p11", writeup: "" }, // TODO: write-up with maps and results
    media: {
      type: "image",
      src: "assets/images/forest-species-map.webp",
      alt: "Map of Estonia where every forest stand is coloured by its predicted main tree species: birch, pine, spruce, grey alder, aspen and black alder",
      credit: "Predicted main tree species for every Estonian forest stand, 2022. Legend in Estonian: kask = birch, mänd = pine, kuusk = spruce, hall lepp = grey alder, haab = aspen, must lepp = black alder.",
    },
  },
  {
    id: "data-story",
    cover: { color: "butter", icon: "sparkle" },
    group: "data",
    title: "Interactive data story",
    status: "planned",
    year: "Jan 2027",
    oneLiner: "A data visualisation project built as an interactive website, ideally on the forest data.",
    goal: "A page where readers explore the data themselves instead of reading static charts.",
    tags: ["Data visualisation", "Web"],
    links: {},
  },
  {
    id: "art-index",
    cover: { color: "sky", icon: "chart" },
    group: "data",
    title: "Art Index dashboards",
    status: "shipped",
    year: "2022–2023",
    oneLiner: "Interactive dashboards of European and Estonian art auction data, built in Python and Streamlit at Kanvas.ai.",
    problem: "Turn scattered historical auction records into a market index that investors can read.",
    approach:
      "Python pipelines to collect, clean and structure auction data from 2002 onward, and interactive charts of price index, sales volume, artists and auction houses.",
    tags: ["Python", "Streamlit", "Data pipelines", "Data visualisation"],
    links: { code: "https://github.com/kanvas-ai/artindex" },
    media: {
      type: "image",
      src: "assets/images/artindex-europe.webp",
      alt: "The Kanvas.ai Europe art index dashboard: price index and volume charts and treemaps of sales by artist and auction house",
      scroll: true,
      credit: "Europe art index dashboard, Kanvas.ai. Hover to scroll, click to open full size.",
    },
  },

  // ---------------- Building now ----------------
  {
    id: "our-game",
    cover: { color: "peach", icon: "controller" },
    group: "now",
    title: "Folklore Tower Defence",
    status: "active",
    year: "Working title",
    oneLiner: "A tower defence game rooted in folklore, built by two people: an artist and me, developing with AI coding assistants.",
    media: {
      type: "image",
      src: "assets/images/folklore-td.webp",
      alt: "Isometric tower defence board on a mossy field, with folklore-inspired towers, enemies on the path and a wave 7 damage panel",
      credit: "Work-in-progress gameplay. Art by my teammate.",
    },
    problem: "How fast can a two-person team ship a playable game when one of them works with AI assistants?",
    approach: "Small vertical slices, an AI-assisted workflow I document in a dev log, and early playtests.",
    goal: "A playable build by mid-March 2027, tested by 10 players.",
    tags: ["Game dev", "AI-assisted development"],
    links: { writeup: "posts/how-i-build-a-game-with-ai.html" },
  },
  {
    id: "engraving-preview",
    cover: { color: "butter", icon: "pen" },
    group: "now",
    title: "Engraving preview",
    status: "planned",
    year: "2027",
    oneLiner: "Preview how an image looks engraved on wood, metal or leather, with different engraving methods.",
    problem: "Inspired by my father's engraving tools: you can't see the result before you burn it in.",
    goal: "A polished tool I use myself, and a live demo right here on this page.",
    tags: ["Image processing", "Front end", "Interactive tool"],
    links: {},
  },
  {
    id: "corgi-focus",
    cover: { color: "rose", icon: "timer" },
    group: "now",
    title: "Corgi focus app",
    status: "planned",
    year: "2027",
    oneLiner: "A Pomodoro timer with lofi music and site blocking, kept company by an animated corgi.",
    goal: "A product other people actually use: 5–10 friends using it regularly.",
    tags: ["Product", "Browser extension", "Animation"],
    links: {},
  },
  {
    id: "ai-enemy",
    cover: { color: "lilac", icon: "chat" },
    group: "now",
    title: "Local AI enemy",
    status: "planned",
    year: "2027",
    oneLiner: "A small arena game where a local language model controls an enemy that talks, taunts and reacts.",
    problem: "Turning model output into reliable game actions, fast enough to feel live.",
    goal: "Measured latency, and a test set that checks the enemy follows its rules.",
    tags: ["LLM", "Prompting", "Evaluation", "Game AI"],
    links: {},
  },

  // ---------------- Game jams ----------------
  {
    id: "game-jams",
    cover: { color: "sky", icon: "controller" },
    group: "jams",
    title: "Game jam games",
    status: "shipped",
    year: "Team projects",
    oneLiner: "Small games made with teams under jam deadlines. Two of them you can play right now.",
    // TODO: make this sound like you: which jams, what you usually do on a team, a favourite moment
    intro:
      "Game jams are a big part of me: a theme, a tight deadline, a team, and at the end a game people can actually play. They taught me to cut scope, prototype fast and finish.",
    others: ["Agrometry", "Conquestinare"],
    // kind: "browser" shows "Play in browser", "download" shows "Download"
    games: [
      { title: "Cawlector", blurb: "", url: "https://mxssw.itch.io/crawlector", kind: "browser" }, // TODO: one-line description
      { title: "Kretk", blurb: "A horror trek through a haunted bog to get a shovel back, past wisps, wolves and mermaids.", url: "https://taavi200.itch.io/kretk", kind: "download" },
    ],
    tags: ["Rapid prototyping", "Teamwork", "Shipping to a deadline"],
    links: { itch: "" }, // TODO: link to an itch.io collection of your jam games, once you make one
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

