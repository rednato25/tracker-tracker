// src/data/trackers/infinityhd.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

export const infinityhd: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "infinityhd",
  name: "InfinityHD",
  abbreviation: "IHD",
  url: "https://infinityhd.net",
  description: "English private tracker for HD movies and TV, with anime and music sections.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Movies / TV",
  contentCategories: ["Movies", "TV", "Anime", "Music"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#8f6cff",
  logo: "/tracker-logos/infinityhd_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  // ── Community ───────────────────────────────────────────────────────
  // Text supplied by a member from the login-gated User Class Requirements
  // page on 2026-12-10. Gravity and Light are parallel paths from Protostar.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "InfinityHD User Class Requirements page",
    accessedAt: "2026-12-10",
    sourceLastModified: null,
    verification: "published",
    note:
      "Supplied by a member on 2026-12-10 from the login-gated User Class Requirements page. Classes are checked daily; a member who qualifies on both paths keeps the highest class. One month is read as 30 days and one year as 365.",
  },
  rankPaths: [
    {
      id: "gravity",
      label: "Gravity path",
      description: "Seeders: seed size, ratio, account age and average seed time",
    },
    {
      id: "light",
      label: "Light path",
      description: "Uploaders: upload or seed size, ratio, uploads and average seed time",
    },
  ],
  rankUnresolved: [
    "Light ranks also need uploads in the last 30 days. The UNIT3D API exposes only the total upload count, so each Light goal carries an unchecked recent-upload condition.",
    "A member who qualifies on both paths keeps the highest class; the app shows both branches and follows the observed class.",
    "Special groups and staff classes are outside the earned ladder.",
  ],
  userClasses: [
    {
      name: "Flicker",
      requirements: "Ratio below 0.40 — cannot start new downloads",
      outsideLadder: "below",
    },
    {
      name: "Stardust",
      requirements: "New accounts, ratio 0.40 or better. 5 DL slots",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-stardust-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
        ],
      },
    },
    {
      name: "Protostar",
      requirements:
        "2 weeks, 100 GiB upload, ratio 0.50 or better, 1 week avg seedtime. 10 DL slots, requests",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-protostar-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "At least 2 weeks registered" },
          { kind: "numeric", id: "ihd-protostar-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "At least 100 GiB uploaded" },
          { kind: "numeric", id: "ihd-protostar-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.5, scope: "account", label: "Ratio at least 0.50" },
          { kind: "numeric", id: "ihd-protostar-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 7 * DAY, scope: "account", label: "Average seed time at least 1 week" },
        ],
      },
    },
    // Gravity (seeders)
    {
      name: "Asteroid",
      path: "gravity",
      requirements:
        "2 months, 250 GiB seedsize, ratio 0.60 or better, 2 weeks avg seedtime. 15 DL slots",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-asteroid-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "ihd-asteroid-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 250 * GiB, scope: "account", label: "Seed size at least 250 GiB" },
          { kind: "numeric", id: "ihd-asteroid-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.60" },
          { kind: "numeric", id: "ihd-asteroid-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 14 * DAY, scope: "account", label: "Average seed time at least 2 weeks" },
        ],
      },
    },
    {
      name: "Moon",
      path: "gravity",
      requirements:
        "3 months, 500 GiB seedsize, ratio 0.75 or better, 1 month avg seedtime. 20 DL slots, invites",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-moon-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "ihd-moon-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "Seed size at least 500 GiB" },
          { kind: "numeric", id: "ihd-moon-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.75, scope: "account", label: "Ratio at least 0.75" },
          { kind: "numeric", id: "ihd-moon-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
        ],
      },
    },
    {
      name: "Planet",
      path: "gravity",
      requirements:
        "4 months, 1 TiB seedsize, ratio 1.00 or better, 1 month 2 weeks avg seedtime. 30 DL slots, invites",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-planet-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 120, scope: "account", label: "At least 4 months registered" },
          { kind: "numeric", id: "ihd-planet-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "Seed size at least 1 TiB" },
          { kind: "numeric", id: "ihd-planet-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "ihd-planet-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 44 * DAY, scope: "account", label: "Average seed time at least 1 month 2 weeks" },
        ],
      },
    },
    {
      name: "Gas Giant",
      path: "gravity",
      requirements:
        "6 months, 2.5 TiB seedsize, ratio 1.00 or better, 2 months avg seedtime. 50 DL slots, invites, invite forums, freeleech",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-gas-giant-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "ihd-gas-giant-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 2.5 * TiB, scope: "account", label: "Seed size at least 2.5 TiB" },
          { kind: "numeric", id: "ihd-gas-giant-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "ihd-gas-giant-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
        ],
      },
    },
    {
      name: "Black Hole",
      path: "gravity",
      requirements:
        "1 year, 16 TiB seedsize, ratio 1.50 or better, 3 months avg seedtime. Unlimited DL slots, invites, invite forums, freeleech, HnR immunity",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-black-hole-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "ihd-black-hole-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 16 * TiB, scope: "account", label: "Seed size at least 16 TiB" },
          { kind: "numeric", id: "ihd-black-hole-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.50" },
          { kind: "numeric", id: "ihd-black-hole-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
        ],
      },
    },
    // Light (uploaders)
    {
      name: "Spark",
      path: "light",
      requirements:
        "1 month, 100 GiB seedsize or 250 GiB upload, ratio 0.75 or better, 50 uploads, 5 uploads in the last 30 days. 15 DL slots, modqueue bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-spark-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ihd-spark-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "Seed size at least 100 GiB" },
              { kind: "numeric", id: "ihd-spark-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 250 * GiB, scope: "account", label: "At least 250 GiB uploaded" },
            ],
          },
          { kind: "numeric", id: "ihd-spark-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.75, scope: "account", label: "Ratio at least 0.75" },
          { kind: "numeric", id: "ihd-spark-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
          { kind: "non-numeric", id: "ihd-spark-recent-uploads", label: "At least 5 uploads in the last 30 days (not tracked automatically)" },
        ],
      },
    },
    {
      name: "Beacon",
      path: "light",
      requirements:
        "2 months, 250 GiB seedsize or 500 GiB upload, ratio 1.00 or better, 75 uploads, 10 uploads in the last 30 days, 2 weeks avg seedtime. 20 DL slots, modqueue bypass, invites",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-beacon-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ihd-beacon-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 250 * GiB, scope: "account", label: "Seed size at least 250 GiB" },
              { kind: "numeric", id: "ihd-beacon-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
            ],
          },
          { kind: "numeric", id: "ihd-beacon-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "ihd-beacon-uploads", metric: "uploads", comparison: "gte", requiredValue: 75, scope: "account", label: "At least 75 uploads" },
          { kind: "non-numeric", id: "ihd-beacon-recent-uploads", label: "At least 10 uploads in the last 30 days (not tracked automatically)" },
          { kind: "numeric", id: "ihd-beacon-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 14 * DAY, scope: "account", label: "Average seed time at least 2 weeks" },
        ],
      },
    },
    {
      name: "Flare",
      path: "light",
      requirements:
        "3 months, 500 GiB seedsize or 1 TiB upload, ratio 1.00 or better, 100 uploads, 20 uploads in the last 30 days, 3 weeks avg seedtime. 30 DL slots, modqueue bypass, invites",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-flare-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ihd-flare-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "Seed size at least 500 GiB" },
              { kind: "numeric", id: "ihd-flare-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
            ],
          },
          { kind: "numeric", id: "ihd-flare-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "ihd-flare-uploads", metric: "uploads", comparison: "gte", requiredValue: 100, scope: "account", label: "At least 100 uploads" },
          { kind: "non-numeric", id: "ihd-flare-recent-uploads", label: "At least 20 uploads in the last 30 days (not tracked automatically)" },
          { kind: "numeric", id: "ihd-flare-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 21 * DAY, scope: "account", label: "Average seed time at least 3 weeks" },
        ],
      },
    },
    {
      name: "Nova",
      path: "light",
      requirements:
        "4 months, 1 TiB seedsize or 2.5 TiB upload, ratio 1.50 or better, 250 uploads, 30 uploads in the last 30 days, 1 month avg seedtime. 50 DL slots, modqueue bypass, invites, invite forums, freeleech",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-nova-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 120, scope: "account", label: "At least 4 months registered" },
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ihd-nova-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "Seed size at least 1 TiB" },
              { kind: "numeric", id: "ihd-nova-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 2.5 * TiB, scope: "account", label: "At least 2.5 TiB uploaded" },
            ],
          },
          { kind: "numeric", id: "ihd-nova-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.50" },
          { kind: "numeric", id: "ihd-nova-uploads", metric: "uploads", comparison: "gte", requiredValue: 250, scope: "account", label: "At least 250 uploads" },
          { kind: "non-numeric", id: "ihd-nova-recent-uploads", label: "At least 30 uploads in the last 30 days (not tracked automatically)" },
          { kind: "numeric", id: "ihd-nova-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
        ],
      },
    },
    {
      name: "Supernova",
      path: "light",
      requirements:
        "9 months, 10 TiB seedsize or 25 TiB upload, ratio 2.00 or better, 500 uploads, 50 uploads in the last 30 days, 2 months avg seedtime. Unlimited DL slots, modqueue bypass, invites, invite forums, freeleech, HnR immunity",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ihd-supernova-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 270, scope: "account", label: "At least 9 months registered" },
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ihd-supernova-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size at least 10 TiB" },
              { kind: "numeric", id: "ihd-supernova-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "At least 25 TiB uploaded" },
            ],
          },
          { kind: "numeric", id: "ihd-supernova-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.00" },
          { kind: "numeric", id: "ihd-supernova-uploads", metric: "uploads", comparison: "gte", requiredValue: 500, scope: "account", label: "At least 500 uploads" },
          { kind: "non-numeric", id: "ihd-supernova-recent-uploads", label: "At least 50 uploads in the last 30 days (not tracked automatically)" },
          { kind: "numeric", id: "ihd-supernova-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
        ],
      },
    },
    // Special groups and staff
    { name: "Lodestar", requirements: "Trusted friends of the site", outsideLadder: "above" },
    { name: "Internal", requirements: "Internal release group members", outsideLadder: "above" },
    { name: "Fusion", requirements: "Known release group members and encoders", outsideLadder: "above" },
    { name: "Pathfinder", requirements: "Dedicated members recognised for their support", outsideLadder: "above" },
    { name: "Owner", requirements: "Site owner", outsideLadder: "above" },
    { name: "Sysop", requirements: "Site system operator", outsideLadder: "above" },
    { name: "Admin", requirements: "Administrator", outsideLadder: "above" },
    { name: "Moderator", requirements: "Site moderator", outsideLadder: "above" },
    { name: "Torrent Moderator", requirements: "Torrent moderator", outsideLadder: "above" },
    {
      name: "Torrent Editor",
      requirements: "Edits torrent titles, descriptions and other torrent information",
      outsideLadder: "above",
    },
  ],
  releaseGroups: [],
  bannedGroups: [
    "1000",
    "24xHD",
    "41RGB",
    "4K4U",
    "AG",
    "AOC",
    "AROMA",
    "aXXo",
    "AZAZE",
    "BARC0DE",
    "BAUCKLEY",
    "BdC",
    "beAst",
    "BONE",
    "BRiNK",
    "BRrip",
    "BTM",
    "C1NEM4",
    "C4K",
    "CDDHD",
    "CHAOS",
    "CHD",
    "CHX",
    "CiNE",
    "COLLECTiVE",
    "CREATiVE24",
    "CrEwSaDe",
    "CTFOH",
    "d3g",
    "DDR",
    "DepraveD",
    "DNL",
    "DRX",
    "EDITH",
    "EPiC",
    "EuReKA",
    "EVO",
    "FaNGDiNG0",
    "Feranki1980",
    "FGT",
    "FiSTER",
    "FMD",
    "FRDS",
    "FZHD",
    "GalaxyRG",
    "GalaxyTV",
    "GHD",
    "GHOSTS",
    "GPTHD",
    "GRACE",
    "HDHUB4U",
    "HDS",
    "HDT",
    "HDTime",
    "HDWinG",
    "HiQVE",
    "iHYTECH",
    "in",
    "iNTENSO",
    "iPlanet",
    "ION10",
    "iVy",
    "jennaortegaUHD",
    "JFF",
    "KC",
    "KiNGDOM",
    "KIRA",
    "L0SERNIGHT",
    "LAMA",
    "Leffe",
    "Liber8",
    "LiGaS",
    "LT",
    "LUCY",
    "MarkII",
    "MeGusta",
    "Mesc",
    "mHD",
    "MTeam",
    "mSD",
    "MT",
    "MySiLU",
    "NaNi",
    "NhaNc3",
    "nHD",
    "nikt0",
    "nSD",
    "OFT",
    "Paheph",
    "PATOMiEL",
    "POKE",
    "PRODJi",
    "PSA",
    "PTNK",
    "RARBG",
    "RDN",
    "Rifftrax",
    "RU4HD",
    "SANTi",
    "SasukeducK",
    "Scene",
    "SHD",
    "ShieldBearer",
    "SM737",
    "STUTTERSHIT",
    "SUNSCREEN",
    "TBS",
    "TEKNO3D",
    "TG",
    "TGx",
    "Tigole",
    "TIKO",
    "TORRENTGALAXY",
    "UNiON",
    "VIDEOHOLE",
    "VISIONPLUSHDR-X",
    "VXT",
    "WAF",
    "WiKi",
    "WKS",
    "worldmkv",
    "x0r",
    "XLF",
    "YIFY",
    "YTSMX",
    "Zero00",
    "Zeus",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.4,
    seedTimeHours: 120,
    loginIntervalDays: 90,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Maintain an overall ratio of 0.4 or better. Falling below restricts downloading, freeleech included",
      "- Check for other seeders before removing a torrent; don't drop the last seed",
      "- Only seed content your client directly holds. No seeding from cloud/debrid/remote storage",
      "- All torrents require a minimum of 5 days (120 hours) seedtime, regardless of ratio",
      "- Seedtime starts only after 100% completion; a 10% buffer exists before minimums apply",
      "- Disconnected > 24h without meeting seedtime → pre-warning PM, with 48h to resume",
      "- Disconnected > 168h (7 days) without meeting seedtime → HnR warning",
      "- HnR warnings stay active 14 days (or clear after 5 days of seeding the warned torrent)",
      "- 3 active HnR warnings → download and request privileges disabled",
      "",
      "## Reseeding",
      "",
      "- Only request reseeds on dead torrents with no activity for 3+ days",
      "- A single-seeder torrent may be requested only after leeching it for 3+ days and confirming the seeder is unreachable or consistently too slow",
      "",
      "## Requests",
      "",
      "- Search thoroughly before requesting; one title per request (whole season for ongoing TV)",
      "- Specific-release requests must state a valid reason (quality, size, source, audio tracks)",
      "- Fulfilled requests must be downloaded and seeded for at least 14 days",
      "- Approve or deny a filled request within 14 days, or staff may auto-approve it",
      "- Claimed requests must be uploaded within 7 days",
      "",
      "## Inviting",
      "",
      "- Trading, selling, or publicly giving away invites is forbidden; self-inviting is banned",
      "- Inviters are responsible for their invitees' conduct",
      "",
      "## Community",
      "",
      "- One account per person per lifetime; account trading/sharing is a permanent ban",
      "- Inactivity (no login or seeding) leads to automatic disabling after 90 days",
      "- No re-uploading InfinityHD-exclusive content to public trackers/DDL/Usenet, and no reselling downloaded content",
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
