// src/data/trackers/luminarr.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

export const luminarr: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "luminarr",
  name: "Luminarr",
  abbreviation: "LUME",
  url: "https://luminarr.me",
  description:
    "Movies and TV tracker with Radarr/Sonarr integration and TRaSH Guides quality profiles with an Arr-themed UI.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Movies / TV",
  contentCategories: ["Movies", "TV"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#7891d1",
  logo: "/tracker-logos/luminarr_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "Luminarr class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
  ],
  userClasses: [
    { name: "Validating", requirements: "New account, no privileges", outsideLadder: "below" },
    {
      name: "Leech",
      requirements: "Ratio below threshold. 0 download slots",
      outsideLadder: "below",
    },
    {
      name: "User",
      requirements: "Ratio ≥ 0.6. 5 download slots, can upload",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-user-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.6" },
        ],
      },
    },
    {
      name: "Member",
      requirements: "Upload ≥ 50 GiB, ratio ≥ 0.6, age ≥ 2 weeks. 10 download slots, can invite",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-member-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * GiB, scope: "account", label: "At least 50 GiB uploaded" },
          { kind: "numeric", id: "lum-member-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.6" },
          { kind: "numeric", id: "lum-member-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "At least 2 weeks registered" },
        ],
      },
    },
    {
      name: "Power User",
      requirements:
        "Upload ≥ 500 GiB, ratio ≥ 1.0, age ≥ 1 month, avg seedtime ≥ 2 weeks, 5+ uploads. 25 download slots, invite forum",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
          { kind: "numeric", id: "lum-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.0" },
          { kind: "numeric", id: "lum-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "lum-power-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 14 * DAY, scope: "account", label: "Average seed time at least 2 weeks" },
          { kind: "numeric", id: "lum-power-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
        ],
      },
    },
    {
      name: "Seeder",
      requirements:
        "Ratio ≥ 1.0, age ≥ 1 month, avg seedtime ≥ 1 month, seed size ≥ 2 TiB. 25 download slots",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-seeder-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.0" },
          { kind: "numeric", id: "lum-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "lum-seeder-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
          { kind: "numeric", id: "lum-seeder-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 2 * TiB, scope: "account", label: "Seed size at least 2 TiB" },
        ],
      },
    },
    {
      name: "Elite",
      requirements:
        "Upload ≥ 5 TiB, ratio ≥ 2.0, age ≥ 3 months, avg seedtime ≥ 1 month, 25+ uploads. 50 download slots, freeleech, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-elite-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "lum-elite-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.0" },
          { kind: "numeric", id: "lum-elite-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "lum-elite-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
          { kind: "numeric", id: "lum-elite-uploads", metric: "uploads", comparison: "gte", requiredValue: 25, scope: "account", label: "At least 25 uploads" },
        ],
      },
    },
    {
      name: "Archivist",
      requirements:
        "Ratio ≥ 2.0, age ≥ 3 months, avg seedtime ≥ 2 months, seed size ≥ 8 TiB. 50 download slots, freeleech, torrent moderation bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-archivist-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.0" },
          { kind: "numeric", id: "lum-archivist-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "lum-archivist-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
          { kind: "numeric", id: "lum-archivist-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 8 * TiB, scope: "account", label: "Seed size at least 8 TiB" },
        ],
      },
    },
    {
      name: "Data Hoarder",
      requirements:
        "Upload ≥ 15 TiB, ratio ≥ 3.0, age ≥ 6 months, avg seedtime ≥ 2 months, seed size ≥ 15 TiB, 50+ uploads. 75 download slots, freeleech, double upload, HnR immune",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-hoarder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 15 * TiB, scope: "account", label: "At least 15 TiB uploaded" },
          { kind: "numeric", id: "lum-hoarder-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 3.0, scope: "account", label: "Ratio at least 3.0" },
          { kind: "numeric", id: "lum-hoarder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "lum-hoarder-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
          { kind: "numeric", id: "lum-hoarder-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 15 * TiB, scope: "account", label: "Seed size at least 15 TiB" },
          { kind: "numeric", id: "lum-hoarder-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
        ],
      },
    },
    {
      name: "Torrent Master",
      requirements:
        "Upload ≥ 25 TiB, ratio ≥ 4.0, age ≥ 9 months, avg seedtime ≥ 3 months, seed size ≥ 15 TiB, 75+ uploads. 100 download slots, freeleech, double upload, HnR immune",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-master-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "At least 25 TiB uploaded" },
          { kind: "numeric", id: "lum-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 4.0, scope: "account", label: "Ratio at least 4.0" },
          { kind: "numeric", id: "lum-master-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 270, scope: "account", label: "At least 9 months registered" },
          { kind: "numeric", id: "lum-master-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
          { kind: "numeric", id: "lum-master-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 15 * TiB, scope: "account", label: "Seed size at least 15 TiB" },
          { kind: "numeric", id: "lum-master-uploads", metric: "uploads", comparison: "gte", requiredValue: 75, scope: "account", label: "At least 75 uploads" },
        ],
      },
    },
    {
      name: "Elite Torrent Master",
      requirements:
        "Upload ≥ 50 TiB, ratio ≥ 5.0, age ≥ 1 year, avg seedtime ≥ 3 months, seed size ≥ 20 TiB, 100+ uploads. 100 download slots, freeleech, double upload, HnR immune",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lum-elite-master-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "At least 50 TiB uploaded" },
          { kind: "numeric", id: "lum-elite-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 5.0, scope: "account", label: "Ratio at least 5.0" },
          { kind: "numeric", id: "lum-elite-master-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "lum-elite-master-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
          { kind: "numeric", id: "lum-elite-master-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "Seed size at least 20 TiB" },
          { kind: "numeric", id: "lum-elite-master-uploads", metric: "uploads", comparison: "gte", requiredValue: 100, scope: "account", label: "At least 100 uploads" },
        ],
      },
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.6,
    seedTimeHours: 72,
    loginIntervalDays: 90,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Must seed for 72 hours (3 days) minimum",
      "- Applies even to freeleech torrents",
      "- HnR triggers after downloading ≥ 10% and being disconnected for 7 days",
      "- Pre-warning sent at day 6 — reconnecting resets the 7-day grace period",
      "- HnR warnings expire after 4 weeks or can be seeded off",
      "- 3 active warnings → download privileges revoked",
      "- BON can also be used to remove warnings",
      "",
      "## Ratio",
      "",
      "- Minimum ratio: 0.6",
      "- Below 0.6 → download privileges disabled",
      "- Ratio recovery via seeding or uploading new content",
      "",
      "## Account Inactivity",
      "",
      "- 90 days without login → account disabled",
      "- Disabled accounts can be recovered within 90 days via staff",
      "- After 180 days total inactivity → account pruned permanently",
      "",
      "## General",
      "",
      "- One account per person per lifetime",
      "- No account sharing, trading, or selling",
      "- Passkey is personal — do not share torrent files or announce URLs",
      "- No modified clients or ratio manipulation",
      "",
      "## Uploading",
      "",
      "- Follow naming conventions and quality standards",
      "- MediaInfo and screenshots required for encodes",
      "- No scene-renamed releases or quality-misrepresented content",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: true,
  warningNote: "Unverified! Not tested against a live account.",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: false,
  profileUrlPattern: "",
}
