import type { Project, SiteConfig } from "@/types/site";
import { projectSlugs } from "./slug"; // relative: vite.config loads this file before the @ alias exists

/**
 * Builds the Discord "component embed" (Components V2) for the link preview.
 * https://docs.discord.com/developers/link-previews/component-embeds
 *
 * The result is derived from `SITE.projects`, so reordering or editing projects
 * in site.config.ts updates the embed on the next build. Discord only allows a
 * single top-level Container, no `flags`, and a 3,000-byte payload.
 */

const MAX_BYTES = 3000;

const image = (p: Project) => p.embedImage ?? p.cover;

/** The dedicated preview for one project's link (`/<slug>`): its title, blurb and cover. */
export function buildProjectEmbed(site: SiteConfig, p: Project, slug: string): { component: unknown } {
  const cfg = site.discordEmbed;
  const abs = (path: string) => (/^https?:\/\//.test(path) ? path : new URL(path, cfg.siteUrl).href);
  const img = image(p);
  const url = `${cfg.siteUrl}/${slug}`;

  return checked({
    component: {
      type: 17,
      accent_color: 5793266,
      components: [
        { type: 10, content: `## ${cfg.title ?? `${site.name} Portfolio`}` },
        { type: 14, divider: true, spacing: 1 },
        {
          type: 10,
          content: `### __[${p.title}](${url})__${p.desc ? `\n> ${p.desc}` : ""}\n-# *Developed by ${site.name}*`,
        },
        ...(img ? [{ type: 12, items: [{ media: { url: abs(img) } }] }] : []),
      ],
    },
  });
}

function checked<T>(payload: T): T {
  const bytes = new TextEncoder().encode(JSON.stringify(payload)).length;
  if (bytes > MAX_BYTES) {
    throw new Error(
      `Discord component embed is ${bytes} bytes (limit ${MAX_BYTES}). ` +
        `Shorten project tags or drop a button from discordEmbed.links.`,
    );
  }
  return payload;
}

export function buildDiscordEmbed(site: SiteConfig): { component: unknown } {
  const cfg = site.discordEmbed;
  const abs = (path: string) => (/^https?:\/\//.test(path) ? path : new URL(path, cfg.siteUrl).href);

  // Slugs are computed over the whole list so they match the router's and the /<slug> pages.
  const slugs = projectSlugs(site.projects);
  const live = site.projects
    .map((p, i) => ({ p, url: `${cfg.siteUrl}/${slugs[i]}` }))
    .filter(({ p }) => p.status !== "archived");

  // One line per project: it has to fit 3,000 bytes for the lot, so no descriptions here.
  // The link goes to the project's own preview page, which has the full blurb and cover.
  const line = ({ p, url }: { p: Project; url: string }) =>
    `**[${p.title}](${url})**${p.tags?.length ? ` · ${p.tags.slice(0, 2).join(", ")}` : ""}`;
  const list = (rows: typeof live) => ({ type: 10, content: rows.map(line).join("\n") });

  const commissions = live.filter(({ p }) => p.category === "commissioned");
  const free = live.filter(({ p }) => p.category !== "commissioned" && p.free);
  const own = live.filter(({ p }) => p.category !== "commissioned" && !p.free);

  // Collapsible (type 24) is new and not in the link-preview docs' compatible list yet, so
  // `collapsible: false` falls back to flat headed lists, which are known to render.
  const groups = [
    { label: "Commissions", description: "Built for servers and clients", rows: commissions },
    { label: "Projects", description: "My own and for-sale work", rows: own },
    { label: "Free add-ons", description: "Free to download", rows: free },
  ].filter((g) => g.rows.length);

  const body = cfg.collapsible
    ? [
        {
          type: 24,
          items: groups.map((g, i) => ({
            label: `${g.label} (${g.rows.length})`,
            description: g.description,
            ...(i === 0 && { expanded: true }),
            components: [list(g.rows)],
          })),
        },
      ]
    : groups.flatMap((g) => [{ type: 10, content: `### ${g.label}` }, list(g.rows)]);

  const buttons = (cfg.links ?? []).map((l) => ({ type: 2, style: 5, label: l.label, url: l.url }));

  return checked({
    component: {
      type: 17,
      components: [
        {
          type: 9,
          components: [
            { type: 10, content: `## ${cfg.title ?? site.name}\n**${site.tagline}**\n${cfg.about ?? ""}` },
          ],
          accessory: { type: 11, media: { url: abs(cfg.avatar ?? "/images/embed/profile.png") } },
        },
        { type: 10, content: `-# ${site.skills.join(" · ")}` },
        { type: 14, divider: true, spacing: 1 },
        ...body,
        ...(buttons.length ? [{ type: 14, divider: false, spacing: 1 }, { type: 1, components: buttons }] : []),
      ],
    },
  });
}
