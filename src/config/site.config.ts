import type { SiteConfig } from "@/types/site";

/**
 * Everything shown on the portfolio page.
 *
 * Edit this file to add or update content — no HTML/TS changes needed. The
 * `SiteConfig` type is enforced at build time, so a bad `status` or `color`
 * key fails `npm run build` instead of silently rendering nothing.
 *
 * Conventions:
 * - External links are absolute (https://...).
 * - Local paths are root-absolute and live under `public/` (e.g. /images/foo.png).
 * - `md` fields take inline markdown or a path such as /markdown/astral-engine.md.
 */
export const SITE: SiteConfig = {
  // ---------------------------------------------------------------------------
  // Identity / hero
  // ---------------------------------------------------------------------------
  name: "AdemDEV",
  // Overrides the top-bar logo text only; falls back to `name`.
  // brandText: "AdemDEV.xyz",
  tagline: "Minecraft & Discord Development",
  subtitle:
    "A developer specialising in MC Bedrock Scripting, Discord bots, and Endstone Plugins. Creating new projects every month.",

  email: "ademdev@skyrosmc.com",
  github: "https://github.com/AdemonG1tHub",
  discord: "ademondiscrd",
  discordUserId: "673193669104500736",
  // Discord's public API doesn't expose "About me" or profile theme colours, so set them here
  // (bio is markdown, theme is [primary, accent]). A live lookup overrides these when it can.
  discordBio:
    "__**MCBE Developer**__\n> :black_reply: **https://ademdev.xyz/**\n\nDM me for any work needing done, I can create Minecraft add-ons, websites, discord bots, and much more!\n\nFree Add-ons -> https://www.curseforge.com/members/ademdev/projects\n\n**` JS / TS — HTML / CSS — Python `**",
  discordTheme: ["#b77206", "#f41aff"],

  FOOTER: {
    tagLine: "Not affiliated with Mojang Studios.",
  },

  // Discord link preview (Components V2), built from `projects` at build time.
  // Needs to stay under Discord's 3,000 byte cap: `npm run build` fails if it does not.
  discordEmbed: {
    siteUrl: "https://ademdev.xyz",
    title: "AdemDEV",
    about: "MCBE developer. Add-ons, Discord bots and websites. **DM me for work!**",
    // Made from the Discord avatar + decoration (hub.ts), flattened because a thumbnail is one image.
    avatar: "/images/embed/profile.png",
    links: [
      { label: "Website", url: "https://ademdev.xyz" },
      { label: "Discord", url: "https://discord.gg/CN4U5kkfTm" },
      { label: "GitHub", url: "https://github.com/AdemonG1tHub" },
    ],
    collapsible: true,
  },

  // ---------------------------------------------------------------------------
  // Defaults
  // ---------------------------------------------------------------------------
  defaults: {
    // Used by link buttons that don't set a colour of their own.
    // Button colours are OreUI's: primary (green), secondary (white), gold,
    // destructive (red), dungeons, legends, realms — plus blue and neutral.
    linkColor: "gold",
  },

  // ---------------------------------------------------------------------------
  // Stats
  // ---------------------------------------------------------------------------
  stats: [
    { num: "3+", label: "Years of Experience" },
    { num: "5+", label: "Projects Built" },
    { num: "Owner", label: "of Realm Explorer" },
    { num: "Intermediate", label: "Developer" },
  ],

  // ---------------------------------------------------------------------------
  // Skills chips
  // ---------------------------------------------------------------------------
  skills: [
    "TypeScript",
    "Python",
    "Node.js",
    "Discord.js/py",
    "Bedrock Scripting API",
    "Endstone Plugins",
    "GitHub Apps",
    "HTML / CSS",
  ],

  // ---------------------------------------------------------------------------
  // Projects
  // ---------------------------------------------------------------------------
  // Required: title, desc. Everything else is optional.
  // `category` picks the tab on /ore/hub: "commissioned" | "projects" (default) | "free".
  // `cover` looks best at 1000x400. `gallery` entries may be images or videos.
  projects: [
    {
      icon: "🔥",
      title: "Swift Vanilla",
      category: "commissioned",
      desc: "A fully custom DonutSMP Shop like add-on for MCBE, but featuring other content like Stats, Warps, /pay, a custom sidebar, and even fully configurable modules inside a /admin command.",
      tags: ["TypeScript", "JSON UI", "Chest UI"],
      status: "active",
      color: "#2f7bf5",
      cover: "/images/cover-art/SwiftVanilla.png",
      links: [{ label: "Join the Discord", url: "https://discord.gg/6bQ2JXeVE", color: "blue" }],
      gallery: [
        { url: "/images/swift-vanilla/mainmenu.png", caption: "Main Menu" },
        { url: "/images/swift-vanilla/scoreboard.png", caption: "Scoreboard" },
        { url: "/images/swift-vanilla/buyshop.png", caption: "Buy Shop" },
        { url: "/images/swift-vanilla/buyshopconfirm.png", caption: "Amount Selection" },
        { url: "/images/swift-vanilla/sellshop.png", caption: "Sell Shop" },
        { url: "/images/swift-vanilla/stats.png", caption: "Stats" },
        { url: "/images/swift-vanilla/admin.png", caption: "Admin Menu" },
        { url: "/images/swift-vanilla/payuser.png", caption: "/pay" },
      ],
    },
    {
      icon: "🍌",
      title: "Arkadia",
      category: "commissioned",
      desc: "A custom add-on for Arkadia, featuring land claiming, teams, God affinity system, external DB backup system, a bedrock-protocol bot, and much more!",
      tags: ["TypeScript", "JSON UI", "MongoDB", "Node.js"],
      status: "active",
      color: "#ee7905",
      cover: "/images/cover-art/Arkadia.png",
      embedImage: "/images/embed/arkadia.webp", // Discord preview only
      links: [{ label: "Join the Discord", url: "https://discord.gg/vGJUTEWjUM", color: "blue" }],
      gallery: [
        { url: "/images/arkadia/mainmenu.png", caption: "Main Menu" },
        { url: "/images/arkadia/teammenu.png", caption: "Team Menu" },
        { url: "/images/arkadia/claimchunk.png", caption: "Claiming Land" },
        { url: "/images/arkadia/raids.png", caption: "Raid a Team" },
        { url: "/images/arkadia/choosegod.png", caption: "Choose a God" },
        { url: "/images/arkadia/challenge.png", caption: "Confirmation Screen" },
        { url: "/images/arkadia/god.png", caption: "God Menu" },
        { url: "/images/arkadia/admin.png", caption: "Admin Panel" },
      ],
    },
    {
      icon: "🧩",
      title: "Octane Skygen",
      category: "commissioned",
      desc: "The Shop System for Octane Skygen, additionally featuring customisable NPCs which can be used to open Shops via Chest UI menus.",
      tags: ["TypeScript", "JSON UI", "Chest UI"],
      status: "active",
      color: "#42A5F5",
      cover: "/images/cover-art/OctaneSkygen.png",
      links: [{ label: "Join the Discord", url: "https://discord.gg/3wfj3DWB3", color: "blue" }],
      gallery: [
        { url: "/images/octane/npc.png", caption: "NPC" },
        { url: "/images/octane/shopmenu.png", caption: "Shop Menu Example" },
        { url: "/images/octane/admin.png", caption: "Admin Menu" },
        { url: "/images/octane/createshop.png", caption: "Create Shop" },
        { url: "/images/octane/createnpc.png", caption: "Create NPC" },
      ],
    },
    {
      title: "Plots System",
      category: "commissioned",
      desc: "A custom plots system for Minecraft Bedrock servers. Featuring a GUI menu, plot claiming, and plot management.",
      status: "active",
      color: "#299c10",
      cover: "/images/cover-art/PlotsSystem.png",
      gallery: [{ url: "/images/plots-system/plots.mov", caption: "Video Example" }],
      tags: ["addon", "minecraft", "download"],
      md: "/markdown/plots-system.md",
      links: [{ label: "Contact to Purchase", url: "https://discord.gg/CN4U5kkfTm", color: "secondary" }],
    },
    {
      icon: "💫",
      title: "Realm Transfer",
      category: "commissioned",
      desc: "An add-on which transfers players from a Realm to a server, via the @minecraft/server-admin Scripting API. (Mojang has now patched this)",
      tags: ["TypeScript", "Scripting API"],
      status: "archived",
      color: "#fd09f9",
      cover: "/images/cover-art/RealmTransfer.png",
    },
    {
      icon: "🎨",
      title: "DesignX",
      category: "projects",
      desc: "A design and image editor plus a pixel-art texture editor for game assets. Runs in the browser and as a Windows desktop app, with a canvas engine, filters and text layout built from scratch, brand kits, custom themes and a built-in Discord Embed Creator.",
      tags: ["TypeScript", "React", "Tauri", "Rust", "Canvas"],
      status: "active",
      color: "#6366f1",
      cover: "/images/cover-art/DesignX.png",
      links: [
        { label: "Open DesignX", url: "https://app.designx.lol", color: "blue" },
        { label: "Website", url: "https://designx.lol", color: "neutral" },
      ],
      gallery: [
        { url: "/images/designx/home.png", caption: "Main Menu" },
        { url: "/images/designx/editor.png", caption: "Design Editor & Filters" },
        { url: "/images/designx/texture.png", caption: "Pixel-Art Texture Editor" },
        { url: "/images/designx/themes.png", caption: "Themes" },
        { url: "/images/designx/discord.png", caption: "Discord Embed Creator" },
      ],
    },
    {
      icon: "🧩",
      title: "Animated Ranks",
      category: "projects",
      free: true,
      desc: "A unique Ranks add-on for Minecraft Bedrock, featuring custom animated ranks with gradients supporting tons of different swatches of colours! Fully customisable in-game config, with a custom GUI menu and a /ranks command.",
      tags: ["TypeScript", "JSON UI"],
      status: "wip",
      color: "#f523ee",
      cover: "/images/cover-art/AnimatedRanks.gif",
      links: [
        { label: "Download on MCPEDL", url: "https://mcpedl.com/animated-ranks/", color: "primary" },
        { label: "Download on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/animated-ranks", color: "gold" },
      ],
      gallery: [
        { url: "/images/animated-ranks/preview.mp4", caption: "Preview" },
        { url: "/images/animated-ranks/mainmenu.png", caption: "Ranks Menu" },
        { url: "/images/animated-ranks/rankedit.png", caption: "Rank Creator" },
        { url: "/images/animated-ranks/colours.png", caption: "Colours" },
        { url: "/images/animated-ranks/presets.png", caption: "Presets" },
        { url: "/images/animated-ranks/config.png", caption: "Config Menu" },
      ],
    },
    {
      icon: "⚔️",
      title: "Kitted Out",
      category: "projects",
      free: true,
      desc: "A kit system for Minecraft Bedrock. Admins create kits in-game from their inventory or a shulker box, keeping enchantments, names and lore. Players claim them from a simple /kits menu. Supports cooldowns, permission tags, custom icons and an admin menu.",
      tags: ["TypeScript", "JSON UI", "Chest UI"],
      status: "active",
      color: "#F5A623",
      cover: "/images/cover-art/KittedOut.png",
      links: [
        { label: "Download on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/kitted-out", color: "gold" },
        { label: "Download on MCPEDL", url: "https://mcpedl.com/kitted-out/", color: "primary" },
      ],
      gallery: [
        { url: "/images/kitted-out/kits.png", caption: "Kits Menu" },
        { url: "/images/kitted-out/admin.png", caption: "Kit Admin Menu" },
        { url: "/images/kitted-out/commands.webp", caption: "Commands" },
      ],
    },
    {
      icon: "🧿",
      title: "Block-Bay",
      category: "projects",
      free: true,
      desc: "A player-to-player marketplace. Players list items for sale, others buy them with in-game money, and sellers get paid even when offline.",
      tags: ["TypeScript", "JSON UI", "Chest UI", "Free Add-on"],
      status: "active",
      color: "#0a87e6",
      cover: "/images/cover-art/BlockBay.png",
      links: [
        { label: "Download on CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/block-bay", color: "gold" },
        { label: "Download on MCPEDL", url: "https://mcpedl.com/block-bay/", color: "primary" },
      ],
      gallery: [
        { url: "https://media.forgecdn.net/attachments/2225/465/screenshot-2026-11-17-195557-png.png" },
        { url: "https://media.forgecdn.net/attachments/2225/467/screenshot-2026-11-17-195744-png.png" },
        { url: "https://media.forgecdn.net/attachments/2225/478/screenshot-2026-11-17-195808-png.png" },
      ],
    },
    {
      title: "AstralCraft Engine",
      category: "projects",
      desc: "A custom Minecraft Bedrock Engine Add-on, featuring a custom GUI, Auction System, Shop System, Factions, Warps, Donator Perks, and much more!",
      tags: ["TypeScript", "JSON UI", "Chest UI"],
      status: "sale",
      color: "#ee0dee",
      cover: "/images/cover-art/AstralCraft.png",
      gallery: [
        { url: "/images/astral-engine/mainmenu.png", caption: "Main Menu" },
        { url: "/images/astral-engine/othermenu.png", caption: "Other Menu" },
        { url: "/images/astral-engine/auction.png", caption: "Auction" },
        { url: "/images/astral-engine/shop.png", caption: "Shop" },
        { url: "/images/astral-engine/factions.png", caption: "Factions" },
        { url: "/images/astral-engine/warps.png", caption: "Warps" },
        { url: "/images/astral-engine/donator.png", caption: "Donator" },
        { url: "/images/astral-engine/settings.png", caption: "Settings" },
        { url: "/images/astral-engine/stats.png", caption: "Stats" },
        { url: "/images/astral-engine/guide.png", caption: "Guide" },
        { url: "/images/astral-engine/crate.png", caption: "Crate" },
        { url: "/images/astral-engine/claim.png", caption: "Claim" },
        { url: "/images/astral-engine/logs.png", caption: "Logs" },
        { url: "/images/astral-engine/pause.png", caption: "Pause" },
        { url: "/images/astral-engine/hud.png", caption: "HUD" },
        { url: "/images/astral-engine/relay.png", caption: "Relay" },
        { url: "/images/astral-engine/log.png", caption: "Log" },
        { url: "/images/astral-engine/discord.png", caption: "Discord" },
        { url: "/images/astral-engine/codeconfig.png", caption: "Config" },
        { url: "/images/astral-engine/codelayout.png", caption: "Code Layout" },
        { url: "/images/astral-engine/codereadme.png", caption: "README" },
      ],
      md: "/markdown/astral-engine.md",
      links: [{ label: "Contact to Purchase", url: "https://discord.gg/CN4U5kkfTm", color: "secondary" }],
    },
    {
      icon: "🦀",
      title: "CrabSMP",
      category: "projects",
      desc: "A fully custom built TypeScript engine / Endstone plugin for a popular Minecraft Bedrock SMP server, CrabSMP. Originally using Astral-Engine, but forked as now 'Crab-Engine Artemis'. This project is mainly developed by Ozorical now.",
      tags: ["TypeScript", "Python", "JSON UI", "Endstone", "Chest UI"],
      status: "active",
      color: "#ee4242",
      cover: "/images/cover-art/CrabSMP.png",
      links: [
        { label: "Join the Discord", url: "https://discord.gg/CrabSMP", color: "blue" },
        { label: "Visit Website", url: "https://crabsmp.net", color: "gold" },
        { label: "Visit Store", url: "https://store.crabsmp.net", color: "legends" },
      ],
      gallery: [
        { url: "/images/crab-engine/othermenu.png", caption: "Other Menu" },
        { url: "/images/crab-engine/mainmenu.png", caption: "Main Menu" },
        { url: "/images/crab-engine/auctionhouse.png", caption: "Auction House" },
        { url: "/images/crab-engine/cosmetic.png", caption: "Cosmetics" },
        { url: "/images/crab-engine/cosmeticpreview.png", caption: "Cosmetic Preview" },
        { url: "/images/crab-engine/discordscreen.png", caption: "Discord Link" },
        { url: "/images/crab-engine/ranks.png", caption: "Ranks" },
        { url: "/images/crab-engine/shop.png", caption: "Shop" },
        { url: "/images/crab-engine/teleport.png", caption: "Teleport" },
        { url: "/images/crab-engine/wild.png", caption: "Wild" },
      ],
    },
    {
      icon: "🔮",
      title: "NexusSMP",
      category: "projects",
      desc: "A custom add-on for NexusSMP, featuring many awesome features, and a high playerbase over the course of 2024-2025.",
      status: "archived",
      color: "#6608fd",
      cover: "/images/cover-art/NexusSMP.png",
      tags: ["JavaScript", "JSON UI", "Large Project"]
    },
    {
      icon: "🌐",
      title: "Realm Explorer",
      category: "projects",
      desc: "A discovery platform for Minecraft Bedrock Realms & Servers. Featuring RE Hub which allows you to join Bedrock servers on console. (I am no longer the owner of this network)",
      tags: ["Python Bot", "Discord Setup", "Discovery Realm Platform"],
      status: "archived",
      color: "#4CAF50",
      cover: "/images/cover-art/RealmExplorer.png",
      gallery: [],
    },
    {
      icon: "🛡️",
      title: "Pixel Badge Icon Pack",
      category: "projects",
      desc: "A collection of 9 pixel art badge like icons for Discord bots, Minecraft servers, or any other project. Free to use with attribution.",
      tags: ["Pixel Art", "Free Resource"],
      status: "active",
      color: "#E91E63",
      cover: "/images/cover-art/PixelBadgePack.png",
      layout: "icons",
      links: [{ label: "Download on Discord", url: "https://discord.gg/CN4U5kkfTm", color: "blue" }],
      gallery: [
        { url: "/images/pixel-badge/red.png", caption: "Red Badge" },
        { url: "/images/pixel-badge/orange.png", caption: "Orange Badge" },
        { url: "/images/pixel-badge/yellow.png", caption: "Yellow Badge" },
        { url: "/images/pixel-badge/lime.png", caption: "Lime Badge" },
        { url: "/images/pixel-badge/lightgreen.png", caption: "Light Green Badge" },
        { url: "/images/pixel-badge/cyan.png", caption: "Cyan Badge" },
        { url: "/images/pixel-badge/blue.png", caption: "Blue Badge" },
        { url: "/images/pixel-badge/purple.png", caption: "Purple Badge" },
        { url: "/images/pixel-badge/pink.png", caption: "Pink Badge" },
      ],
    },
    {
      icon: "🍃",
      title: "MongoDB-MCBE-Bridge",
      category: "projects",
      desc: "A Minecraft Scripting API library for MongoDB integration. Designed for better storage saving / access.",
      tags: ["Open-sourced", "MongoDB", "Node.js", "TypeScript"],
      status: "active",
      color: "#4CAF50",
      cover: "/images/cover-art/MongoDB.png",
      links: [
        { label: "GitHub", url: "https://github.com/AdemonG1tHub/MCBE-MongoDB-API", color: "primary" },
      ],
    },

    // Example archived project — uncomment and fill in. `status: "archived"`
    // is all it takes to move a project into the Archived Projects section.
    // {
    //   icon: "📦",
    //   title: "Example Archived Project",
    //   desc: "A short line on what it was and why it's no longer maintained.",
    //   tags: ["TypeScript", "Scripting API"],
    //   status: "archived",
    //   color: "#9b9b99",
    //   cover: "/images/cover-art/Example.png",
    //   links: [{ label: "Source on GitHub", url: "https://github.com/AdemonG1tHub/example", color: "neutral" }],
    //   gallery: [{ url: "/images/example/menu.png", caption: "Main Menu" }],
    // },
  ],

  // ---------------------------------------------------------------------------
  // Archived projects — projects above with `status: "archived"` are listed
  // here instead of the main grid. With none, the section and its nav link
  // disappear. Set `enabled: false` to keep them in the main grid.
  // ---------------------------------------------------------------------------
  archivedProjects: {
    enabled: true,
    label: "ARCHIVE",
    heading: "Archived Projects",
    note: "NO LONGER MAINTAINED",
    navLabel: "Archive",
  },

  // ---------------------------------------------------------------------------
  // Team — leave `members` empty and the section plus its nav link disappear.
  // ---------------------------------------------------------------------------
  team: {
    label: "TEAM",
    heading: "The Crew",
    members: [],
  },

  // ---------------------------------------------------------------------------
  // Services
  // ---------------------------------------------------------------------------
  services: [
    {
      icon: "🎮",
      name: "Minecraft Developer",
      desc: "Custom Bedrock scripting with TypeScript & Endstone. Quest systems, GUI menus, RPG mechanics, shop systems, and more.",
    },
    {
      icon: "🤖",
      name: "Discord Bot Developer",
      desc: "Feature-rich bots with slash commands, admin panels, Minecraft integrations, and persistent data storage.",
    },
    {
      icon: "🔧",
      name: "Server Infrastructure",
      desc: "CI/CD pipelines, GitHub Actions, SFTP deployment, Pterodactyl panel management, and process automation.",
    },
    {
      icon: "🌐",
      name: "Web Development",
      desc: "Clean, functional websites and tools — full-stack JS/TS with Node.js backends and modern frontends.",
    },
  ],

  // ---------------------------------------------------------------------------
  // Feature flags
  // ---------------------------------------------------------------------------
  featureFlags: {
    showStoreSection: false,
  },

  // Used for the hero's second button only when the store section is hidden.
  storeHiddenCta: {
    action: "url",
    label: "Join Discord ↩",
    copyText: "ademondiscrd",
    url: "https://discord.gg/CN4U5kkfTm",
  },

  // ---------------------------------------------------------------------------
  // Store
  // ---------------------------------------------------------------------------
  currentlySelling: [
    
  ],

  // ---------------------------------------------------------------------------
  // Profile menu (markdown modal)
  // ---------------------------------------------------------------------------
  profileMenu: {
    enabled: true,
    navLabel: "Profile",
    title: "AdemDEV Profile",
    markdownUrl: "https://raw.githubusercontent.com/AdemonG1tHub/AdemonG1tHub/main/README.md",
    buttons: [
      { label: "GitHub", url: "https://github.com/AdemonG1tHub", color: "neutral" },
      { label: "Website", url: "https://ademdev.xyz", color: "gold" },
      { label: "Join Discord", url: "https://discord.gg/CN4U5kkfTm", color: "blue" },
    ],
  },

  // ---------------------------------------------------------------------------
  // Card chip labels
  // ---------------------------------------------------------------------------
  labels: {
    sellingCardLabel: "STORE ITEM",
    projectCardLabel: "PROJECT",
  },
};
