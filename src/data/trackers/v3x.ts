// src/data/trackers/v3x.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const v3x: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "v3x",
  name: "V3X",
  abbreviation: "V3X",
  url: "https://v3x.club",
  description: "French private tracker for movies, TV, audio, books, games and general content.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "v3x",
  apiPath: "/auth/me",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "General",
  contentCategories: ["Movies", "TV", "Music", "Books", "Games", "Anime", "Documentaries", "Apps"],
  language: "French",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#8B5CF6",
  logo: "/tracker-logos/v3x_logo.png",
  bonusName: "Points",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "V3X class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. Level and XP come from the V3X gamification endpoint.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Prestige is shown by the site but is not part of the class thresholds.",
  ],
  userClasses: [
    {
      name: "Figurant",
      requirements: "Level 1, 0 XP",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "v3x-figurant-level", metric: "level", comparison: "gte", requiredValue: 1, scope: "account", label: "At least level 1" },
          { kind: "numeric", id: "v3x-figurant-xp", metric: "xp", comparison: "gte", requiredValue: 0, scope: "account", label: "At least 0 XP" },
        ],
      },
    },
    {
      name: "Second rôle",
      requirements: "Level 10, 11 088 XP",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "v3x-second-level", metric: "level", comparison: "gte", requiredValue: 10, scope: "account", label: "At least level 10" },
          { kind: "numeric", id: "v3x-second-xp", metric: "xp", comparison: "gte", requiredValue: 11088, scope: "account", label: "At least 11,088 XP" },
        ],
      },
    },
    {
      name: "Tête d'affiche",
      requirements: "Level 25, 100 128 XP",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "v3x-tete-level", metric: "level", comparison: "gte", requiredValue: 25, scope: "account", label: "At least level 25" },
          { kind: "numeric", id: "v3x-tete-xp", metric: "xp", comparison: "gte", requiredValue: 100128, scope: "account", label: "At least 100,128 XP" },
        ],
      },
    },
    {
      name: "Réalisateur",
      requirements: "Level 45, 479 248 XP",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "v3x-realisateur-level", metric: "level", comparison: "gte", requiredValue: 45, scope: "account", label: "At least level 45" },
          { kind: "numeric", id: "v3x-realisateur-xp", metric: "xp", comparison: "gte", requiredValue: 479248, scope: "account", label: "At least 479,248 XP" },
        ],
      },
    },
    {
      name: "Palme d'Or",
      requirements: "Level 70, 1 641 648 XP",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "v3x-palme-level", metric: "level", comparison: "gte", requiredValue: 70, scope: "account", label: "At least level 70" },
          { kind: "numeric", id: "v3x-palme-xp", metric: "xp", comparison: "gte", requiredValue: 1641648, scope: "account", label: "At least 1,641,648 XP" },
        ],
      },
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    // The site blocks downloads below 0.5 and warns at 0.7; 0.5 is the
    // hard floor the health alert can represent.
    minimumRatio: 0.5,
    seedTimeHours: 48,
    loginIntervalDays: 50,
    fulfillmentPeriodHours: 336,
    satisfactionMode: "any",
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Ratio",
      "",
      "- Aim for a ratio of at least 1",
      "- The site warns at 0.7 and blocks new downloads below 0.5",
      "- Seed what you download for as long as possible",
      "",
      "## Seeding & H&R",
      "",
      "- Seed each download for 2 days within 14 days, or reach ratio 1",
      "- 3 active H&R records lead to a one-week suspension",
      "",
      "## Freeleech & points",
      "",
      "- Torrents of 100 GiB and larger are permanently freeleech",
      "- Members can put a release on freeleech for 7 days (progressive token price)",
      "- Seeding earns bonus points, spendable in the shop",
      "",
      "## Community",
      "",
      "- No insults, harassment, racism, sexism or hate",
      "- Sharing a member's personal information is an immediate ban",
      "- No account, invite or ratio trading; one account per person",
      "- Cheating with a modified client or fake upload reports is a ban",
      "",
      "## Sponsorship",
      "",
      "- A guest banned for cheating costs you invite rights for six months",
      "- A second cheating guest costs them permanently; your account is safe",
      "- Proven collusion bans you too",
      "",
      "## Sanctions",
      "",
      "- Warnings stay active for six months",
      "- After three active warnings the account is suspended for one week",
      "",
      "## Levels",
      "",
      "- XP comes from daily missions, daily login, comments and seeding",
      "- Levelling from L to L+1 costs 400 + (L-1)x140 + (L-1)^2x12 XP",
      "- At level 100 prestige resets you to level 1 with an extra star",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: false,
  profileUrlPattern: "/u/{username}",
}
