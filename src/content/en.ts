export const en = {
  meta: {
    title: "launchme: all your games in one launcher",
    description:
      "A free, open-source game launcher for Windows, Linux and macOS. Steam, Battle.net, Epic, GOG, Xbox and more in one library, in TV mode or Desktop mode. Native C++, no Electron.",
    imageAlt: "launchme in TV mode: a row of games over the art of the chosen one",
  },
  nav: { label: "Main", skip: "Skip to content", download: "Download", language: "Polski", languageLabel: "Przejdź na polską wersję" },
  hero: {
    lead: "All your games in one launcher, on Windows, Linux and Mac.",
    storesLabel: "Stores in the library",
    download: { windows: "Download for Windows", linux: "Download for Linux", macos: "Download for Mac", other: "See downloads" },
    also: "Other systems:",
    free: "Free and open source",
    switchLabel: "Show the app",
    tv: "TV mode",
    window: "Desktop mode",
    tvAlt: "TV mode: Phantom Blade Zero fills the screen, with a row of game tiles along the bottom",
    windowAlt: "Desktop mode: stores in a sidebar, a wall of covers, and the chosen game on the right",
  },
  library: {
    title: "Every store, one library",
    text: "Your games side by side, wherever you bought them. GOG, Epic, Amazon and itch.io games install without those stores’ own apps. Emulated games, Minecraft from Prism Launcher and your own folders fit in too.",
    native: "On Linux and Mac, launchme picks the native version first. If there isn’t one, the Windows game runs through Proton or Wine.",
    alt: "The library as a list, with the poster of Hades II on the left and its details on the right",
  },
  looks: {
    title: "Pick a home screen",
    text: "TV mode has seven layouts made for a controller, with sounds to match. Desktop mode has 17 colour themes. Both can be dark or light, with rounded or square corners.",
    switchLabel: "Home layouts",
    items: {
      psfive: { name: "PSfive", alt: "PSfive layout: tabs and small tiles on top, the game’s logo and a Play button below" },
      xmb: { name: "XMB", alt: "XMB layout: collections run across, the games of one collection run down" },
      metro: { name: "Metro", alt: "Metro layout: large coloured tiles, here one for each console" },
    },
  },
  stores: {
    title: "Find something to play",
    switchLabel: "Store tabs",
    items: {
      deals: {
        name: "Deals",
        text: "Free games to keep, giveaways and discounts from Steam, GOG, Epic, itch.io and other shops, on one page.",
        alt: "The Deals tab: games that are free right now, with their old prices crossed out",
      },
      launchers: {
        name: "Launchers",
        text: "Still need a store’s own app, an emulator or game streaming? Install it from here.",
        alt: "The Launchers tab: tiles for Steam, GOG Galaxy, Epic, EA, Ubisoft, Battle.net, Rockstar and others",
      },
      recomps: {
        name: "Recomps",
        text: "PC ports of console games. Drop in your own disc or cartridge image. launchme checks it, installs the port and adds it to your library.",
        alt: "The recomp installer: a large disc with a dashed outline, waiting for the player’s own disc image",
      },
      switch: {
        name: "Switch",
        text: "On a Mac, turn a Switch game you own into an app. You need your own copy and the keys from your own console; launchme includes neither. Experimental: it takes macOS 26.6 and Xcode 27 or newer.",
        alt: "The Switch tab on a Mac: a list of games reported to run, and a row for finding the ones you have",
      },
    },
  },
  downloads: {
    title: "One screen for every download",
    text: "See what is installing, how fast it goes and what comes next. Pause it, reorder it, or just watch the disc spin.",
    switchLabel: "Colours",
    dark: "Dark",
    light: "Light",
    alt: "Downloads: a spinning disc, the steps of the installation, its speed as a chart, and the next game in the queue",
  },
  freeze: {
    title: "Freeze a game, come back later",
    text: "Suspend one game, start another, and pick up the first exactly where you stopped. No saving, no loading screens.",
    limits: "Works on Windows, Linux and Mac once you turn on Quick Resume. A frozen game stays in memory, so it’s gone after a restart. Online games may disconnect.",
    running: "Running",
    suspended: "Suspended",
    hint: "Drawn for this page. Pick the suspended game to switch.",
  },
  extras: {
    title: "What else it does",
    items: {
      trailers: { title: "Trailers behind the menu", text: "Stay on a game and its trailer starts, even if you didn’t buy it on Steam. Press R3 for full screen, or add your own videos. You turn trailers on in Settings." },
      assistant: {
        title: "An AI assistant with character",
        text: "She knows your library, remembers your chats and helps you pick a game. She’s optional, and runs on Gemini, Claude, Grok or your own Ollama.",
        ask: "What should I play?",
        alt: "Mika, one of the assistant’s characters, holding a controller",
      },
      saves: { title: "Saves with a way back", text: "Turn on automatic backups for PC and emulated games, and restore an older copy when you need it.", copies: ["Before playing", "After playing"], restore: "Restore" },
      emulation: { title: "Consoles next to PC games", text: "Point launchme at your ROM folders. It finds your emulators, checks for missing BIOS files and shows each console as a tile.", alt: "Tiles for GameCube, Switch, PlayStation, Wii, Amiga and other systems" },
      music: { title: "Game soundtracks", text: "Play the ones you own on Steam, or find a game’s music on YouTube." },
      pads: { title: "Made for a controller", text: "Test every button and stick. On Windows, DualSense haptics work over Bluetooth in games that support them." },
      profiles: { title: "Everyone has their own", text: "A separate library, settings and PIN for each person. For a child you pick the collections and set a daily limit.", people: ["You", "Child", "Guest"] },
      news: { title: "What’s coming out", text: "A release calendar by month, the most wanted games on Steam and gaming news in your language, all in one place called Glance.", alt: "Glance: the most wanted games on Steam with their release dates" },
    },
  },
  friends: {
    title: "See who’s playing",
    text: "Friends from Steam, Xbox and Epic share one list. Chat with your Steam friends and join their game when it allows it.",
    alt: "A small friends panel above the bottom bar, with a Join button next to a friend who is playing Hades II",
  },
  game: {
    title: "Everything about a game, on its page",
    alt: "The page of Lies of P: Install button, description, achievements and time to beat",
    items: [
      { name: "Mods", text: "ReShade, OptiScaler and DLSS, on Windows and for Proton games on Linux." },
      { name: "Frame rate", text: "An FPS counter and a limiter, where the system and the game allow it." },
      { name: "Properties", text: "Covers, descriptions, launch options and scripts, all yours to change." },
    ],
  },
  get: {
    title: "Get launchme",
    version: "Version",
    installer: "Installer",
    zip: "Zip, no installation",
    appimage: "AppImage",
    macZip: "Download zip",
    windows: { name: "Windows", text: "Windows 10 and 11." },
    linux: { name: "Linux", text: "One file for PCs, Steam Deck and other handhelds. Experimental." },
    macos: {
      name: "macOS",
      text: "Apple silicon, macOS 14 or newer. Experimental.",
      soon: "The Mac version isn’t in this release yet.",
      open: "How to open it the first time",
      why: "Apple hasn’t signed the app, so macOS blocks the first start.",
    },
    note: "I build launchme with AI coding agents and use it every day. If something breaks, tell me on",
    or: "or",
  },
  footer: {
    label: "Project links",
    links: { source: "Source code", changelog: "Changelog", releases: "All releases", sdk: "Plugin SDK", license: "GPL-3.0 license" },
    legal:
      "launchme isn’t affiliated with any store or console maker, and it includes no games, ROMs, BIOS files or keys. Game art belongs to its owners. The recomp catalogue comes from RecompLauncher by Ripalda; Switch games are built with nxnative.",
  },
};

export type Dict = typeof en;
