// src/data/trackers/skipthecommercials.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const TiB = 1024 ** 4
const DAY = 86_400

export const skipthecommercials: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "skipthecommercials",
  name: "SkipTheCommercials",
  abbreviation: "STC",
  url: "https://skipthecommercials.xyz",
  description:
    "TV-only private tracker focused on commercial-free television content. Strict upload standards with mandatory mediainfo and screenshots. No trumping or dupe rules and all versions coexist. House group STC handles internal releases.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "TV Only",
  contentCategories: ["TV", "Movies", "Anime"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#b026ff",
  logo: "/tracker-logos/skipthecommercials_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",
  announceHosts: ["skipthecommercials.xyz"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "SkipTheCommercials class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Staff and donation classes are outside the earned ladder.",
  ],
  userClasses: [
    // System
    {
      name: "Pruned",
      requirements:
        "System — disabled due to 90+ days inactivity, 30 days to reactivate before deletion",
      outsideLadder: "below",
    },
    { name: "Banned", requirements: "System — banned", outsideLadder: "below" },
    { name: "Disabled", requirements: "System — disabled", outsideLadder: "below" },
    { name: "Validating", requirements: "System — awaiting validation", outsideLadder: "below" },
    // Dynamic. upload-based
    {
      name: "Leech",
      requirements: "Ratio below 0.4 — download privileges revoked",
      outsideLadder: "below",
    },
    {
      name: "User",
      requirements:
        "Upload ≥ 0 B, ratio ≥ 0.40. Starts with 50 GiB upload credit. Upload torrents, send invites",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-user-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "PowerUser",
      requirements: "Upload ≥ 1 TiB, ratio ≥ 0.40, age ≥ 30 days",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "stc-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "stc-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 30 days registered" },
        ],
      },
    },
    {
      name: "SuperUser",
      requirements: "Upload ≥ 5 TiB, ratio ≥ 0.40, age ≥ 60 days",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-super-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "stc-super-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "stc-super-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 60 days registered" },
        ],
      },
    },
    {
      name: "ExtremeUser",
      requirements:
        "Upload ≥ 20 TiB, ratio ≥ 0.40, age ≥ 90 days. Refundable, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-extreme-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "At least 20 TiB uploaded" },
          { kind: "numeric", id: "stc-extreme-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "stc-extreme-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 90 days registered" },
        ],
      },
    },
    {
      name: "InsaneUser",
      requirements:
        "Upload ≥ 50 TiB, ratio ≥ 0.40, age ≥ 180 days. Double upload, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-insane-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "At least 50 TiB uploaded" },
          { kind: "numeric", id: "stc-insane-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "stc-insane-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 180 days registered" },
        ],
      },
    },
    {
      name: "Veteran",
      requirements:
        "Upload ≥ 100 TiB, ratio ≥ 0.40, age ≥ 365 days. Freeleech, H&R immune, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-veteran-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
          { kind: "numeric", id: "stc-veteran-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "stc-veteran-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 365 days registered" },
        ],
      },
    },
    {
      name: "Seeder",
      requirements: "Seed size ≥ 5 TiB, age ≥ 30 days, avg seedtime ≥ 30 days. Refundable",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-seeder-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size at least 5 TiB" },
          { kind: "numeric", id: "stc-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 30 days registered" },
          { kind: "numeric", id: "stc-seeder-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 30 days" },
        ],
      },
    },
    {
      name: "Archivist",
      requirements:
        "Seed size ≥ 10 TiB, age ≥ 60 days, avg seedtime ≥ 60 days. Freeleech, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "stc-archivist-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size at least 10 TiB" },
          { kind: "numeric", id: "stc-archivist-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 60 days registered" },
          { kind: "numeric", id: "stc-archivist-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 60 days" },
        ],
      },
    },
    // Staff-assigned
    {
      name: "Trial Uploader",
      requirements:
        "Staff — new uploaders, uploads require staff approval. 75 uploads to promote to Uploader",
      outsideLadder: "above",
    },
    {
      name: "Uploader",
      requirements: "Staff — freeleech, double upload, H&R immune, refundable",
      outsideLadder: "above",
    },
    {
      name: "Internal",
      requirements: "Staff — internal release group. Freeleech, torrent moderation bypass",
      outsideLadder: "above",
    },
    {
      name: "Trustee",
      requirements:
        "Staff — retired staff or staff from respected trackers. Freeleech, H&R immune, torrent moderation bypass",
      outsideLadder: "above",
    },
    {
      name: "Editor",
      requirements: "Staff — maintains torrent page quality",
      outsideLadder: "above",
    },
    {
      name: "Torrent Moderator",
      requirements: "Staff — moderates torrent queue",
      outsideLadder: "above",
    },
    {
      name: "Moderator",
      requirements: "Staff — day-to-day site moderation",
      outsideLadder: "above",
    },
    { name: "Administrator", requirements: "Staff — full admin tools", outsideLadder: "above" },
    // Donation
    {
      name: "VIP",
      requirements: "Donation — freeleech, double upload, H&R immune",
      outsideLadder: "above",
    },
  ],
  releaseGroups: ["STC", "PR0WL3R", "SP24", "GRiMM"],
  bannedGroups: [],
  notableMembers: ["Clicker", "Awilix", "PewPew"],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.4,
    seedTimeHours: 168,
    loginIntervalDays: 90,
    fulfillmentPeriodHours: 720,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Ratio",
      "",
      "- Minimum ratio: 0.4 (you can download up to 2.5x what you upload)",
      "- Falling below 0.4 moves you to Leech group — download privileges revoked",
      "- Buffer = Upload x 2.5 − Download",
      "- New users start with 50 GiB upload credit",
      "- Low ratios may result in severe consequences including banning in extreme cases",
      "",
      "## Seedtime & Hit and Run",
      "",
      "- 7-day (168h) seedtime required on all torrents once >5% downloaded",
      "- Seedtime clock starts when you reach 100% — partial downloads not recommended",
      "- You do not have to seed 24/7, but must complete 168h within 30 days",
      "- Bonus points earned for seeding beyond the 7-day minimum",
      "- 3 active H&R warnings → download privileges revoked",
      "- 5 active H&R warnings → banned from STC",
      "- Active H&R warnings expire after 7 days but remain in warning history permanently",
      "",
      "## Refundable Torrents",
      "",
      "- Available to Seeder, ExtremeUser, and Uploader classes",
      "- Seeding a refundable torrent for 30 days refunds credited download",
      "- Refund rate: 4% per day for 25 days, starting after the 5-day H&R seedtime completes",
      "- Refunds capped at torrent size — cannot refund more than once",
      "",
      "## Bonus Points (BON)",
      "",
      "- Earned for every torrent seeded past the minimum seedtime",
      "- Larger and older torrents earn more points; long-term seeding earns extra",
      "- Resurrecting dead torrents earns extra BON and freeleech tokens",
      "- 20% tax on all BON gifts and tips",
      "- BON Store: personal 24h freeleech and other items",
      "",
      "## Upload Rules",
      "",
      "- TV content primarily — uploads need staff approval (except mod-q exempt classes)",
      "- Must seed uploads for at least 7 days (14 days preferred)",
      "- Single files must not be inside a folder; multi-file packs in one top-level folder, no nesting",
      "- No NFOs, subtitle files, or extra files — media files only",
      "- Do not upload single episodes if a full season is already released",
      "- All files in a pack must have uniform resolution, source, format, and release group",
      "- Screenshots and mediainfo required in descriptions",
      "- Descriptions must be in English, no links to other trackers",
      "- Do not include synopsis, poster, or ratings already on the torrent page",
      "- Allowed types: Remux, Encode, WEB-DL, WEBRip, Full Disc",
      "",
      "## Naming Conventions",
      "",
      "- Title format: Name Year Resolution Source Audio Video-Tag",
      "- Example: American Auto S02E10 Passion Project 1080p PCOK WEB-DL DDP5.1.H.264-STC",
      "- Scene/P2P group releases: never alter original filenames or folder names",
      "- User releases must follow STC naming conventions",
      "- Never remove or replace group tags",
      "",
      "## Trumping & Dupes",
      "",
      "- No trumping or dupe rules — all versions coexist",
      "",
      "## Prohibited Content",
      "",
      "- No password-protected archives (ZIP, RAR) — no RARs allowed at all",
      "- No cams, screeners, telecines, or pre-release content",
      "- No re-tagged or renamed content",
      "- No porn or adult content (including profile pictures)",
      "- No illegal content — child exploitation reported immediately",
      "",
      "## Requests",
      "",
      "- Must be for content not yet on STC",
      "- Must be fillable within a relevant time — do not request unreleased TV",
      "- Include TMDB and IMDB links, specify resolution and type",
      "- Do not alter requests after creation (typo fixes OK)",
      "- If no response within 7 days, report for staff auto-approval",
      "",
      "## Account & Inactivity",
      "",
      "- One account per person per lifetime — no deletions, no reinstatement after ban/prune",
      "- Must seed ≥ 1 torrent or login once every 90 days",
      "- Pruned after 90 days inactivity, 30 additional days to reactivate by logging in",
      "- Absences over 90 days must be reported to staff",
      "",
      "## General Rules",
      "",
      "- No download/upload boosting or cheating; no modified torrent clients",
      "- Uploading STC content to public trackers, Usenet, private indexers, or DDL sites prohibited",
      "- English only in forums and chat",
      "- No aggressive behavior, hate speech, trolling, or racial slurs",
      "- No discussing, trading, or selling invites outside designated subforum",
      "- Respect staff decisions",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/users/{username}",

  // ── Stats (omit this block entirely if no real data is available) ───
  stats: {
    userCount: 1498,
    activeUsers: 1393,
    torrentCount: 7921,
    seedSize: "106.86 TiB",
    statsUpdatedAt: "March 2026",
  },
}
