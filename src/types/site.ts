/**
 * Shapes for everything rendered on the portfolio page.
 *
 * `src/config/site.config.ts` is checked against these, so a typo in the config
 * is a build error rather than a blank section at runtime.
 */

import type { OreButtonColor } from "oreui-web";

/**
 * Button colours: OreUI's own (`primary` is its default green), plus `blue`
 * and `neutral`, which tokens.css defines with the same `--ore-button-*`
 * variables the library uses.
 */
export type LinkColor = OreButtonColor | "blue" | "neutral";

export type ProjectStatus = "active" | "wip" | "archived" | "sale";

/** Which tab a project is listed under on the /ore/hub layout. */
export type ProjectCategory = "commissioned" | "projects";

export interface LinkButton {
  label: string;
  url: string;
  /** Falls back to `defaults.linkColor` when unset or unknown. */
  color?: LinkColor;
  /** Optional CSS colour for the label itself, e.g. "#ffcc00". */
  textColor?: string;
}

export interface MediaItem {
  url: string;
  caption?: string;
  /** Inferred from the file extension when omitted. */
  type?: "image" | "video";
  /** Poster frame for videos. */
  poster?: string;
}

export interface Stat {
  num: string;
  label: string;
}

export interface Project {
  title: string;
  /** Short blurb for the card and the modal. Optional when `md` is provided. */
  desc?: string;
  /**
   * Emoji, or a path/URL to an image — a Minecraft glyph, a custom Discord
   * emoji, anything. Values that look like a path or URL render as an `<img>`;
   * everything else renders as text.
   *   "🪙" | "/images/glyphs/coin.png" | "https://cdn.example.com/emoji.webp"
   */
  icon?: string;
  /**
   * Long-form description shown in the project modal: inline markdown, or a
   * path to a `.md` file under `public/` (e.g. /markdown/astral-engine.md).
   * When set it replaces `desc` in the modal and enables the font switcher.
   */
  md?: string;
  tags?: string[];
  status?: ProjectStatus;
  /**
   * Tab/section on the /ore/hub layout: "commissioned" (built for a server or client),
   * "projects" (your own products and platforms, the default).
   */
  category?: ProjectCategory;
  /** Shows a "Free" tag on the card and in the project popup. */
  free?: boolean;
  /** Custom URL slug; defaults to a slugified title. */
  slug?: string;
  /** Accent colour (hex). */
  color?: string;
  /** Card banner, ideally 1000x400. */
  cover?: string;
  /** Image for the Discord link preview only; falls back to `cover`. */
  embedImage?: string;
  links?: LinkButton[];
  gallery?: MediaItem[];
  /**
   * How `gallery` is shown in the popup. "icons" is for asset packs: a
   * pixel-crisp preview with a tile grid and per-icon download, instead of the
   * screenshot carousel. Defaults to "screenshots".
   */
  layout?: "screenshots" | "icons";
}

export interface StoreItem {
  id: string;
  title: string;
  price?: string;
  short?: string;
  slug?: string;
  icon?: string;
  color?: string;
  cover?: string;
  images?: MediaItem[];
  tags?: string[];
  /** Inline markdown, or a path to a `.md` file under `public/`. */
  md?: string;
  links?: LinkButton[];
}

export interface TeamMember {
  role: string;
  name: string;
  text?: string;
}

export interface Service {
  icon: string;
  name: string;
  desc: string;
}

export interface ProfileMenuConfig {
  enabled?: boolean;
  navLabel?: string;
  title?: string;
  accentColor?: string;
  /** Remote or local markdown; GitHub `blob` URLs are rewritten to `raw`. */
  markdownUrl?: string;
  buttons?: LinkButton[];
}

/**
 * The "Archived Projects" section, filled with every project whose `status`
 * is `"archived"`. With `enabled: false` those projects stay in the main grid.
 */
export interface ArchivedProjectsConfig {
  enabled: boolean;
  label?: string;
  heading?: string;
  /** Small note beside the heading. */
  note?: string;
  navLabel?: string;
}

export interface StoreHiddenCta {
  action: "copy" | "url";
  label?: string;
  copyText?: string;
  url?: string;
}

/**
 * The Discord link preview for the homepage (a Components V2 "component
 * embed"): a profile header, then every non-archived project grouped into
 * Commissions / Projects / Free add-ons. Group membership comes from each
 * project's `category` and `free` flag, so there is nothing to keep in sync.
 */
export interface DiscordEmbedConfig {
  /** Public origin, used to make local paths absolute. */
  siteUrl: string;
  /** Heading; defaults to the site name. */
  title?: string;
  /** A short "about me" under the heading. Markdown; counts towards the 3,000 byte cap. */
  about?: string;
  /** Profile picture shown beside the header (the avatar with its decoration baked in). */
  avatar?: string;
  /** Link buttons under the lists. Link style only. */
  links?: { label: string; url: string }[];
  /** Group the lists into Collapsible dropdowns. Off falls back to headed lists. */
  collapsible?: boolean;
}

export interface SiteConfig {
  name: string;
  brandText?: string;
  tagline: string;
  subtitle: string;
  email?: string;
  github?: string;
  discord?: string;
  /** Discord user ID. The /ore/hub profile card loads this account's avatar, decoration and banner. */
  discordUserId?: string;
  /** Discord "About me" text, markdown. Used on the Hub profile card (a live lookup overrides it when available). */
  discordBio?: string;
  /** Discord profile theme [primary, accent] hex colours, shown as the card gradient. */
  discordTheme?: [string, string];
  FOOTER: { tagLine: string };
  discordEmbed: DiscordEmbedConfig;
  defaults: { linkColor: LinkColor };
  stats: Stat[];
  skills: string[];
  projects: Project[];
  archivedProjects: ArchivedProjectsConfig;
  team: { label?: string; heading?: string; members: TeamMember[] };
  services: Service[];
  featureFlags: { showStoreSection: boolean };
  storeHiddenCta?: StoreHiddenCta;
  currentlySelling: StoreItem[];
  profileMenu?: ProfileMenuConfig;
  labels: { sellingCardLabel: string; projectCardLabel: string };
}
