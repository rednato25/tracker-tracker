// src/data/trackers/rockethd.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const TiB = 1024 ** 4
const DAY = 86_400

export const rockethd: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "rockethd",
  name: "RocketHD",
  abbreviation: "RHD",
  url: "https://rocket-hd.cc",
  description:
    "German private tracker for movies and TV. Uploads must carry a German audio track unless the request asked for the original language.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Movies / TV",
  contentCategories: ["Movies", "TV"],
  language: "German",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#f97316",
  logo: "/tracker-logos/rockethd_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. Upload and seed classes are parallel tracks from User.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "RocketHD class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. The upload and seed tracks are parallel from User.",
  },
  rankPaths: [
    {
      id: "upload",
      label: "Upload path",
      description: "Account age, uploaded bytes and upload count",
    },
    {
      id: "seed",
      label: "Seed path",
      description: "Account age, seed size and average seed time",
    },
  ],
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "The tracker itself is marked unverified against a live account.",
  ],
  userClasses: [
    {
      name: "Leech",
      requirements: "Not connectable for 7+ days. Downgraded, download privileges disabled",
      outsideLadder: "below",
    },
    {
      name: "Lost Soul",
      requirements: "Repeated rule violations or other negative conduct",
      outsideLadder: "below",
    },
    { name: "User", requirements: "Starting group for new accounts" },
    {
      name: "Lunar Explorer",
      path: "upload",
      requirements: "Account age ≥ 2 months, upload ≥ 2 TiB",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-lunar-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "rhd-lunar-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 2 * TiB, scope: "account", label: "At least 2 TiB uploaded" },
        ],
      },
    },
    {
      name: "Deep Space Scout",
      path: "upload",
      requirements: "Account age ≥ 3 months, upload ≥ 5 TiB, 5 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-scout-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "rhd-scout-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "rhd-scout-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
        ],
      },
    },
    {
      name: "Star Seeker",
      path: "upload",
      requirements: "Account age ≥ 6 months, upload ≥ 10 TiB, 10 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-seeker-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "rhd-seeker-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "At least 10 TiB uploaded" },
          { kind: "numeric", id: "rhd-seeker-uploads", metric: "uploads", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 uploads" },
        ],
      },
    },
    {
      name: "Star Navigator",
      path: "upload",
      requirements: "Account age ≥ 12 months, upload ≥ 15 TiB, 25 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-navigator-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 12 months registered" },
          { kind: "numeric", id: "rhd-navigator-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 15 * TiB, scope: "account", label: "At least 15 TiB uploaded" },
          { kind: "numeric", id: "rhd-navigator-uploads", metric: "uploads", comparison: "gte", requiredValue: 25, scope: "account", label: "At least 25 uploads" },
        ],
      },
    },
    {
      name: "Galactic Voyager",
      path: "upload",
      requirements: "Account age ≥ 15 months, upload ≥ 20 TiB, 50 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-voyager-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 455, scope: "account", label: "At least 15 months registered" },
          { kind: "numeric", id: "rhd-voyager-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "At least 20 TiB uploaded" },
          { kind: "numeric", id: "rhd-voyager-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
        ],
      },
    },
    {
      name: "Galactic Pioneer",
      path: "upload",
      requirements: "Account age ≥ 18 months, upload ≥ 100 TiB, 100 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-pioneer-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 545, scope: "account", label: "At least 18 months registered" },
          { kind: "numeric", id: "rhd-pioneer-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
          { kind: "numeric", id: "rhd-pioneer-uploads", metric: "uploads", comparison: "gte", requiredValue: 100, scope: "account", label: "At least 100 uploads" },
        ],
      },
    },
    {
      name: "Supply Shuttle",
      path: "seed",
      requirements: "Account age ≥ 2 months, seed size ≥ 5 TiB, avg seedtime ≥ 1 month",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-shuttle-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "rhd-shuttle-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size at least 5 TiB" },
          { kind: "numeric", id: "rhd-shuttle-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
        ],
      },
    },
    {
      name: "Data Capsule",
      path: "seed",
      requirements: "Account age ≥ 4 months, seed size ≥ 10 TiB, avg seedtime ≥ 2 months",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-capsule-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 120, scope: "account", label: "At least 4 months registered" },
          { kind: "numeric", id: "rhd-capsule-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size at least 10 TiB" },
          { kind: "numeric", id: "rhd-capsule-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
        ],
      },
    },
    {
      name: "Nebula Vault",
      path: "seed",
      requirements: "Account age ≥ 6 months, seed size ≥ 20 TiB, avg seedtime ≥ 3 months",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rhd-vault-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "rhd-vault-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "Seed size at least 20 TiB" },
          { kind: "numeric", id: "rhd-vault-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
        ],
      },
    },
    { name: "Payload Commander", requirements: "Uploader", outsideLadder: "above" },
    {
      name: "Allied Officer",
      requirements: "Staff at another tracker/indexer, or a releaser",
      outsideLadder: "above",
    },
    {
      name: "Honored Traveler",
      requirements: "Especially supportive community member",
      outsideLadder: "above",
    },
    {
      name: "Payload Specialist",
      requirements: "Member of an internal release group",
      outsideLadder: "above",
    },
    { name: "Launch Technician", requirements: "Torrent moderator", outsideLadder: "above" },
    { name: "Flight Assistant", requirements: "Reviews new uploads", outsideLadder: "above" },
    { name: "Flight Director", requirements: "Moderator", outsideLadder: "above" },
    { name: "Chief Engineer", requirements: "Administrator", outsideLadder: "above" },
    { name: "Systems Engineer", requirements: "Developer / tinkerer", outsideLadder: "above" },
    { name: "Mission Commander", requirements: "Site owner", outsideLadder: "above" },
    { name: "Mission Control", requirements: "Bot accounts", outsideLadder: "above" },
  ],
  releaseGroups: [],
  bannedGroups: [
    "1XBET",
    "MEGA",
    "Whistler",
    "WOTT",
    "HELD",
    "FSX",
    "FuN",
    "w00t",
    "BB",
    "266ers",
    "JellyfinPlex",
    "2BA",
    "FritzBox",
    "FUNXDTV",
    "MTZ",
    "Taylor.D",
    "MagicX",
    "PaTroL",
    "GTF",
    "PiKACHU",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 1.0,
    seedTimeHours: 168,
    loginIntervalDays: 60,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Ratio below 1.0 can result in a warning, and in extreme cases, exclusion",
      "- Required seed time is 7 days (168 hours), applying after 5% of the torrent has downloaded",
      "- Partial downloads are not permitted. Seed time starts once the torrent reaches 100%",
      "- 3+ active HnR warnings may result in exclusion",
      "- Clients must be connectable (open port); non-connectable clients earn no bonus points",
      "- Only VPN providers offering port forwarding are allowed",
      "- Not connectable after 7 days → downgraded to Leech (download ban), or in severe cases, exclusion",
      "",
      "## Account Inactivity",
      "",
      "- Inactive after 60 days without login, disabled after a further 30 days",
      "",
      "## Uploads",
      "",
      "- No MIC/CAM/TS/LD releases, upscaled releases (unless whitelisted group), or SD content when an HD version exists",
      "- Uploads must include a German audio track unless the request explicitly asked for original audio",
      "- Complete packs (all seasons, or multiple movies in one torrent) are not permitted",
      "- Once a season is complete it must be re-uploaded as a season pack; individual episodes may then be removed",
      "- MediaInfo/BDInfo required; RARs, samples, proofs, and extra images are not permitted",
      "",
      "## Requests",
      "",
      "- Fulfilled requests carry an extended seed requirement: 10 days after download",
      "- No requests for content not yet officially released (in stores or as an official stream)",
      "- Claimed requests must be fulfilled within 24 hours",
      "",
      "## Invites",
      "",
      "- Inviting someone makes you responsible for their conduct",
      "- Trading invites results in exclusion; careless/reckless invite distribution earns a warning",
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
