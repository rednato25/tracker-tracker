// src/data/trackers/retromoviesclub.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const TiB = 1024 ** 4
const DAY = 86_400

export const retromoviesclub: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "retromoviesclub",
  name: "Retro Movies Club",
  abbreviation: "RMC",
  url: "https://retro-movies.club",
  description:
    "Private movie tracker for films released in 2000 or earlier. Aims to be the definitive archive of classic films.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Classic / Retro Movies",
  contentCategories: ["Movies"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#ff69b4",
  logo: "/tracker-logos/retromoviesclub_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: "https://retro-movies.club/",
    title: "Retro Movies Club User Groups & Ranks page",
    accessedAt: "2026-11-11",
    sourceLastModified: null,
    verification: "published",
    note:
      "Read off the site's User Groups & Ranks page by the owner on 2026-11-11 while logged in. Ranks are checked automatically and every criterion must be met. The ladder follows the site's progression path, which is also its level order.",
  },
  rankUnresolved: [
    "Seed size and average seed time are not in the UNIT3D API. They come from the opt-in profile page read and stay unknown without it.",
    "Mod bypass, freeleech and H&R immunity are perks, not promotion thresholds.",
    "TiB text is read as written.",
  ],
  userClasses: [
    {
      name: "Outtake",
      requirements: "Pruned accounts - removed due to prolonged inactivity.",
      outsideLadder: "below",
    },
    {
      name: "Blacklisted",
      requirements: "Banned for violating site rules - all privileges revoked.",
      outsideLadder: "below",
    },
    {
      name: "Shelved",
      requirements: "Disabled accounts - temporarily or permanently shelved by staff.",
      outsideLadder: "below",
    },
    {
      name: "Audience",
      requirements: "View/download only role - can't upload or invite.",
      outsideLadder: "below",
    },
    {
      name: "Auditioning",
      requirements: "Pending email verification",
      outsideLadder: "below",
    },
    {
      name: "Seat Filler",
      requirements: "Starting class of the progression path: 0 B uploaded, 0.00 ratio",
    },
    {
      name: "Actor",
      requirements: "0 B Uploaded",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-actor-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 0, scope: "account", label: "At least 0 B uploaded" },
        ],
      },
    },
    {
      name: "Film Buff",
      requirements: "1 TiB Uploaded, 0.40 Ratio, 1 Month account age",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-film-buff-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "rmc-film-buff-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "rmc-film-buff-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "Supporting Actor",
      requirements: "5 TiB Uploaded, 0.40 Ratio, 2 Months account age",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-supporting-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "rmc-supporting-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "rmc-supporting-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "Leading Actor",
      requirements: "20 TiB Uploaded, 0.40 Ratio, 3 Months account age, Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-leading-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "rmc-leading-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "At least 20 TiB uploaded" },
          { kind: "numeric", id: "rmc-leading-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "Movie Star",
      requirements: "50 TiB Uploaded, 0.40 Ratio, 6 Months account age, Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-movie-star-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "rmc-movie-star-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "At least 50 TiB uploaded" },
          { kind: "numeric", id: "rmc-movie-star-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "Superstar",
      requirements:
        "0.40 Ratio, 1 Month account age, 1 Month avg seedtime, 5 TiB min seedsize, HnR Immune, Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-superstar-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "rmc-superstar-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time ≥ 1 month" },
          { kind: "numeric", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size ≥ 5 TiB" },
        ],
      },
    },
    {
      name: "Preservationist",
      requirements:
        "0.40 Ratio, 3 Months account age, 2 Months avg seedtime, 10 TiB min seedsize, Freeleech, HnR Immune, Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-preservationist-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "rmc-preservationist-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time ≥ 2 months" },
          { kind: "numeric", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size ≥ 10 TiB" },
        ],
      },
    },
    {
      name: "Screen Legend",
      requirements: "100 TiB Uploaded, 0.40 Ratio, 1 Year account age, Freeleech",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rmc-legend-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "rmc-legend-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
          { kind: "numeric", id: "rmc-legend-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    { name: "Executive", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Producer", requirements: "Staff assigned", outsideLadder: "above" },
    {
      name: "ViP",
      requirements: "Very Important Person - donors and honored members of the community",
      outsideLadder: "above",
    },
    { name: "Film Editor", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Script Supervisor", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Assistant Director", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Director", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Studio Mogul", requirements: "Staff assigned", outsideLadder: "above" },
    { name: "Animatronic", requirements: "Staff assigned", outsideLadder: "above" },
  ],
  releaseGroups: [
    { name: "EORMC", description: "Internal Encodes and Remux group." },
    { name: "RMWD", description: "Internal WebDL release group." },
  ],
  bannedGroups: [
    "[Oj]",
    "3LTON",
    "4yEo",
    "ADE",
    "AFG",
    "AniHLS",
    "AnimeRG",
    "AniURL",
    "AROMA",
    "aXXo",
    "CM8",
    "CrEwSaDe",
    "DeadFish",
    "DNL",
    "ELiTE",
    "eSc",
    "FaNGDiNG0",
    "FGT",
    "Flights",
    "FRDS",
    "FUM",
    "GalaxyRG",
    "HAiKU",
    "HDS",
    "HDTime",
    "INFINITY",
    "ION10",
    "iPlanet",
    "JIVE",
    "KiNGDOM",
    "LAMA",
    "Leffe",
    "LOAD",
    "mHD",
    "nHD",
    "NOIVTC",
    "nSD",
    "PiRaTeS",
    "RARBG",
    "RDN",
    "REsuRRecTioN",
    "RMTeam",
    "SANTi",
    "SicFoI",
    "SPASM",
    "STUTTERSHIT",
    "Telly",
    "TM",
    "UPiNSMOKE",
    "WAF",
    "xRed",
    "XS",
    "YELLO",
    "YIFY",
    "YTS",
    "ZKBL",
    "ZmN",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  // Rules page supplied by a member on 2026-12-10.
  rules: {
    requiredAccountRatio: 0.4,
    requiredTorrentRatio: 0,
    minimumRatio: 0.4,
    seedTimeHours: 48,
    loginIntervalDays: 0,
    fulfillmentPeriodHours: 168,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Ratio",
      "",
      "- All users from Film Buff onward, and all seeder-path classes, must keep a ratio of at least 0.40.",
      "- Falling below 0.40 may result in warnings, download restrictions or demotion.",
      "",
      "## Seeding",
      "",
      "- Seed every torrent for at least 48 hours if 10% or more was downloaded, to avoid a Hit and Run.",
      "- Seed-time only starts once the client reports the torrent as complete. Partial downloads do not accrue seed time.",
      "- Freeleech torrents still have the 48-hour obligation.",
      "",
      "## Content",
      "",
      "- Movies released after 2000 are not allowed; uploads of newer releases are rejected or removed.",
      "",
      "## Promotion and demotion",
      "",
      "- Standard and seeder-path promotions are automatic and checked periodically; no application is needed.",
      "- If a class requirement is no longer met, the system may demote to the appropriate class.",
      "",
      "## Hit and Run",
      "",
      "| Rule | Value |",
      "|---|---|",
      "| Minimum seed time | 48 hours total per torrent |",
      "| Grace period | 7 days from the snatch |",
      "| Pre-warning | PM 1 day before the deadline |",
      "| Max warnings | 3 active warnings = download privileges disabled |",
      "| Warning expiry | 14 days |",
      "| Buffer | Applies only if at least 10% was downloaded |",
      "",
      "- The 48 hours do not need to be consecutive; they accumulate across seeding sessions.",
      "- If a warning is missed, seed the torrent or wait for the 14-day expiry; once active warnings drop below 3, downloads are restored.",
      "",
      "## Invites, accounts and conduct",
      "",
      "- Invites vary by class and are granted or restricted at staff discretion. Selling, trading or publicly offering invites leads to a ban.",
      "- One account per user. Duplicate accounts are banned.",
      "- Ratio cheating, stat manipulation or system abuse leads to an immediate ban.",
      "- Treat everyone with respect. Harassment, hate speech and abuse are not tolerated.",
      "- Staff decisions on classes, promotions and discipline are final.",
      "",
      "## Inactivity",
      "",
      "- Accounts are never disabled or deleted for inactivity. There is no minimum login requirement, and ratio, upload credit and buffer are preserved.",
      "- Hit and Run rules still apply to snatched torrents after a break.",
      "",
      "## Special classes",
      "",
      "- Producer, VIP, Executive, Film Editor, Script Supervisor and all staff classes are appointment only. Do not request them.",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: true,
  warningNote: "Unverified! Not tested against a live account.",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/users/{username}",
}
