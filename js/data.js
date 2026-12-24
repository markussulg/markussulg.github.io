// ============================================================
//  SITE CONTENT: edit this file to update the site.
//  Adding a project = copying one block in PROJECTS and editing it.
//  Empty links ("") are hidden on the page, so placeholders are safe.
// ============================================================

const PROFILE = {
  name: "Markus Sulg",
  role: "Software engineer",
  location: "Tartu, Estonia",
  photo: "assets/images/stickers/vr.webp",   // the starting portrait (matches the default sticker)
  hello: "Hi, I'm Markus 👋",
  headline: "I make software feel alive.",
  // Smaller line under the headline.
  dream: "Kid me wanted to be an inventor. I'm getting there.",
  // Which job: keep it the same as the CV, LinkedIn and GitHub.
  looking: "Open to applied AI, solutions and forward deployed engineering roles.",
  sub: "Software engineer in Tartu. Three years of game AI and VR on a shipped Steam game. Now I build tools, games and machine learning projects with AI assistants.",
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
    // A little personality
    { text: "Events", photo: "assets/images/stickers/startups-digit.webp", caption: "Volunteering at Digit" },
    { text: "Culture", photo: "assets/images/stickers/folk.webp", caption: "In my Estonian folk costume" },
  ],




  // Contact section. Empty values are hidden.
  contactText:
    "I'm looking for an applied AI, solutions or forward deployed engineering role. Available full-time in Tartu, hybrid in Tallinn, or remote from Estonia. Want to talk about a role, make something together, or just say hi? Message me.",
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
//   status:     "shipped" | "completed" | "active" | "planned"   (completed = finished course or side project)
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
    tags: ["Unreal Engine", "Blueprints", "VR", "Gameplay AI"],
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
    id: "vr-construction",
    cover: { color: "peach", icon: "hammer" },
    group: "pro",
    title: "Modular VR construction system",
    status: "shipped",
    year: "Bootstrap Island",
    oneLiner: "Building shelters with your hands in VR, designed so new buildable objects are quick to add.",
    problem: "Building in VR has to feel physical and stay robust, and designers need to add new objects without new code.",
    approach:
      "Sequential build stages, physics attachment logic per material (wood, cordage, palm leaf) and modular tool-hit detection, built from scratch, mostly in Blueprints.",
    result: "Shipped in Bootstrap Island on Steam",
    tags: ["Unreal Engine", "Blueprints", "VR interaction", "Physics", "Modular design"],
    links: {},
  },
  {
    id: "creature-ai",
    cover: { color: "mint", icon: "critter" },
    group: "pro",
    title: "Creature and humanoid AI",
    status: "shipped",
    year: "Bootstrap Island",
    oneLiner: "Animals and tribes that react to the player, the time of day and your reputation. Built mostly in Blueprints.",
    highlights: [
      ["Flying bat AI:", "built from scratch as a freelancer, with physics-based movement and state logic, starting with no Unreal production experience."],
      ["Wildlife:", "owned the pipeline from raw assets to behaviour logic for apes, reptiles and flying threats, including bosses."],
      ["Tribes:", "a 5-tier reputation system with local and global metrics that drives how humanoids behave toward you."],
    ],
    result: "Shipped in Bootstrap Island on Steam",
    tags: ["Blueprints", "Behaviour trees", "State machines", "EQS", "Pathfinding"],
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
      ["Bachelor's thesis:", "Designing a Construction System for Blastronaut Players. I built an eight-quest tutorial in Godot and used player feedback to find usability improvements. The clip shows automation building from that work."],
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
    title: "Tree species in Estonian forests",
    status: "completed",
    year: "ML course project",
    oneLiner: "A machine learning model that predicts the main tree species of a forest stand from satellite data.",
    problem: "Predict the main tree species of every Estonian forest stand inventoried since 2022, about 700,000 stands, from satellite images.",
    approach: "A team project for a machine learning course. I made 16 of the 41 commits, on data preparation, features, model comparison and the maps, and made the main data and evaluation decisions. I wrote much of that code with Claude as a coding assistant, including the validation and reproducibility code, and reviewed the results.",
    result: "79.4% accuracy on 111,000 test stands. XGBoost reached 72.6% on the same stands.",
    highlights: [
      ["Faster downloads:", "I sped up the satellite image downloader from about 1,000 to about 70,000 stands an hour, with identical output."],
      ["No leak:", "I built the data split so no stand is in more than one split. The old method would have put about 35,000 stands in both training and test."],
      ["Kept the hard cases:", "on large stands that are at least 80% one species, the final model scores 94.7%. We kept the small and mixed stands in too, so the overall figure is 79.4%, but it covers real forests and not just the easy ones."],
    ],
    tags: ["Python", "Machine learning", "Real-world data"],
    links: { code: "https://github.com/pashkin243/masinoppe-projekt-p11", writeup: "" }, // TODO: write-up with maps and results
    media: {
      type: "image",
      src: "assets/images/forest-species-map.webp",
      alt: "Map of Estonia where each forest stand inventoried since 2022 is coloured by its predicted main tree species: birch, pine, spruce, grey alder, aspen and black alder",
      credit: "Predicted main tree species for each Estonian forest stand inventoried since 2022 (about 700,000), from 2025 satellite images. Legend in Estonian: kask = birch, mänd = pine, kuusk = spruce, hall lepp = grey alder, haab = aspen, must lepp = black alder.",
    },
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
      "Python pipelines that collect, clean and structure Estonian auction data from 2002 onward, from Haus, Vaal, Vernissage and e-kunstisalong. For the European index I fixed and extended scrapers my teammates started and built the European dashboard pages: price index, sales volume, artists and auction houses.",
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
      { title: "Cawlector", blurb: "A crow in 90s Brooklyn snatching anything shiny. Grab goods with a quick-time event and drop them into your basketball-hoop nest before time runs out.", url: "https://mxssw.itch.io/crawlector", kind: "browser" },
      { title: "Kretk", blurb: "A horror trek through a haunted bog to get a shovel back, past wisps, wolves and mermaids.", url: "https://taavi200.itch.io/kretk", kind: "download" },
    ],
    tags: ["Rapid prototyping", "Teamwork", "Shipping to a deadline"],
    links: { itch: "" }, // TODO: link to an itch.io collection of your jam games, once you make one
  },
];

// Writing, newest first.
const POSTS = [
];

