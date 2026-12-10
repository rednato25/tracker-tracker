// src/data/trackers/lst.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

export const lst: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "lst",
  name: "LST",
  abbreviation: "LST",
  url: "https://lst.gg",
  description:
    "Community-built Movie/TV/Fanres database with a strong focus on HD content. Known for one of the best Fanres selections available. Hosts a 300TB+ public seedbox archive with dedicated 1Gbit connection.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "General",
  contentCategories: [
    "Movies",
    "TV",
    "Music",
    "Games",
    "Apps",
    "XXX",
    "Books",
    "Manga",
    "Education",
    "Fanres",
  ],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#12BC00",
  logo: "/tracker-logos/lst_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",
  announceHosts: ["lst.gg"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. The seedsize and upload classes are parallel from Leech.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "LST class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. The class table's 'seeding X' figure is read as average seed time.",
  },
  rankPaths: [
    {
      id: "seedsize",
      label: "Seedsize path",
      description: "Seed size, ratio, account age, average seed time and torrents seeding",
    },
    {
      id: "upload",
      label: "Upload path",
      description: "Uploaded bytes, upload count, ratio, account age and seeding",
    },
  ],
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "The class table's 'seeding X' figure is read as average seed time, not total seed time.",
  ],
  userClasses: [
    { name: "Leech", requirements: "Default (0 B seedsize, 0.00 ratio)" },
    {
      name: "Crab",
      path: "seedsize",
      requirements: "Seedsize path: 0 B seedsize, 0.40 ratio, 5 torrents seeding",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-crab-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.40" },
          { kind: "numeric", id: "lst-crab-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 torrents seeding" },
        ],
      },
    },
    {
      name: "Goldfish",
      path: "seedsize",
      requirements: "Seedsize path: 100 GiB seedsize, 0.60 ratio, 1 month, seeding 1 week",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-goldfish-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "Seed size at least 100 GiB" },
          { kind: "numeric", id: "lst-goldfish-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.60" },
          { kind: "numeric", id: "lst-goldfish-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "lst-goldfish-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 7 * DAY, scope: "account", label: "Average seed time at least 1 week" },
        ],
      },
    },
    {
      name: "Lobster",
      path: "seedsize",
      requirements: "Seedsize path: 500 GiB seedsize, 0.70 ratio, 2 months, seeding 2 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-lobster-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "Seed size at least 500 GiB" },
          { kind: "numeric", id: "lst-lobster-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.7, scope: "account", label: "Ratio at least 0.70" },
          { kind: "numeric", id: "lst-lobster-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "lst-lobster-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 14 * DAY, scope: "account", label: "Average seed time at least 2 weeks" },
        ],
      },
    },
    {
      name: "Sailboat",
      path: "seedsize",
      requirements:
        "Seedsize path: 10 TiB seedsize, 1.00 ratio, 6 months, seeding 2 months, 25 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-sailboat-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size at least 10 TiB" },
          { kind: "numeric", id: "lst-sailboat-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "lst-sailboat-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "lst-sailboat-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
          { kind: "numeric", id: "lst-sailboat-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 25, scope: "account", label: "At least 25 torrents seeding" },
        ],
      },
    },
    {
      name: "Ship",
      path: "seedsize",
      requirements:
        "Seedsize path: 20 TiB seedsize, 1.50 ratio, 1 year, seeding 3 months, 50 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-ship-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "Seed size at least 20 TiB" },
          { kind: "numeric", id: "lst-ship-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.50" },
          { kind: "numeric", id: "lst-ship-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "lst-ship-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
          { kind: "numeric", id: "lst-ship-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 torrents seeding" },
        ],
      },
    },
    {
      name: "Cargo Ship",
      path: "seedsize",
      requirements:
        "Seedsize path: 50 TiB seedsize, 2.00 ratio, 2 years, seeding 6 months, 75 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-cargo-size", metric: "seedSizeBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "Seed size at least 50 TiB" },
          { kind: "numeric", id: "lst-cargo-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.00" },
          { kind: "numeric", id: "lst-cargo-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 730, scope: "account", label: "At least 2 years registered" },
          { kind: "numeric", id: "lst-cargo-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 180 * DAY, scope: "account", label: "Average seed time at least 6 months" },
          { kind: "numeric", id: "lst-cargo-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 75, scope: "account", label: "At least 75 torrents seeding" },
        ],
      },
    },
    {
      name: "Dolphin",
      path: "upload",
      requirements:
        "Upload path: 10 TiB uploaded, 5 uploads, 1.00 ratio, 3 months, seeding 2 weeks 6 days, 20 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-dolphin-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "At least 10 TiB uploaded" },
          { kind: "numeric", id: "lst-dolphin-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
          { kind: "numeric", id: "lst-dolphin-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "lst-dolphin-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "lst-dolphin-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 20 * DAY, scope: "account", label: "Average seed time at least 2 weeks 6 days" },
          { kind: "numeric", id: "lst-dolphin-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 20, scope: "account", label: "At least 20 torrents seeding" },
        ],
      },
    },
    {
      name: "Whale",
      path: "upload",
      requirements:
        "Upload path: 25 TiB uploaded, 10 uploads, 1.00 ratio, 4 months, seeding 1 month, 25 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-whale-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "At least 25 TiB uploaded" },
          { kind: "numeric", id: "lst-whale-uploads", metric: "uploads", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 uploads" },
          { kind: "numeric", id: "lst-whale-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "lst-whale-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 120, scope: "account", label: "At least 4 months registered" },
          { kind: "numeric", id: "lst-whale-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 1 month" },
          { kind: "numeric", id: "lst-whale-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 25, scope: "account", label: "At least 25 torrents seeding" },
        ],
      },
    },
    {
      name: "Leviathan",
      path: "upload",
      requirements:
        "Upload path: 50 TiB uploaded, 15 uploads, 1.50 ratio, 1 year, seeding 3 months, 50 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-leviathan-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "At least 50 TiB uploaded" },
          { kind: "numeric", id: "lst-leviathan-uploads", metric: "uploads", comparison: "gte", requiredValue: 15, scope: "account", label: "At least 15 uploads" },
          { kind: "numeric", id: "lst-leviathan-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.50" },
          { kind: "numeric", id: "lst-leviathan-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "lst-leviathan-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
          { kind: "numeric", id: "lst-leviathan-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 torrents seeding" },
        ],
      },
    },
    {
      name: "Cthulhu",
      path: "upload",
      requirements:
        "Upload path: 100 TiB uploaded, 20 uploads, 2.00 ratio, 2 years, seeding 6 months, 75 torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "lst-cthulhu-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
          { kind: "numeric", id: "lst-cthulhu-uploads", metric: "uploads", comparison: "gte", requiredValue: 20, scope: "account", label: "At least 20 uploads" },
          { kind: "numeric", id: "lst-cthulhu-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.00" },
          { kind: "numeric", id: "lst-cthulhu-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 730, scope: "account", label: "At least 2 years registered" },
          { kind: "numeric", id: "lst-cthulhu-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 180 * DAY, scope: "account", label: "Average seed time at least 6 months" },
          { kind: "numeric", id: "lst-cthulhu-seeding", metric: "seedingCount", comparison: "gte", requiredValue: 75, scope: "account", label: "At least 75 torrents seeding" },
        ],
      },
    },
  ],
  releaseGroups: [
    { name: "L0ST", description: "Main inhouse group, focused on full discs" },
    { name: "KIMJI", description: "Focused on 1080p AV1 encodes" },
    { name: "coffee", description: "Focused on 1080p x264 and 1080p UHD x265 encodes" },
    { name: "SQS", description: "Focused on 1080p x265 encodes and WEB-DLs" },
    { name: "Yuki", description: "Focused on WEB-DLs" },
  ],
  bannedGroups: [
    "-ZR-",
    "4K4U",
    "Aisha",
    "Aisha@RFX",
    "Alcaide_Kira",
    "AOS",
    "ARCADE",
    "AV1D",
    "aXXo",
    "B3LLUM",
    "BHDStudio",
    "BiTOR",
    "BONE",
    "BRrip",
    "CM8",
    "CREATiVE24",
    "CrEwSaDe",
    "CTFOH",
    "d3g",
    "dAV1nci",
    "DepraveD",
    "DNL",
    "EGEN",
    "EVO",
    "FaNGDiNG0",
    "FGT",
    "flower",
    "FoxTorrentX",
    "GalaxyTV",
    "HD2DVD",
    "HDHub4u",
    "HDT",
    "HDTime",
    "iHYTECH",
    "ION10",
    "iPlanet",
    "iVy",
    "KaPPa",
    "KiNGDOM",
    "LAMA",
    "MeGusta",
    "mHD",
    "mSD",
    "NaNi",
    "NhaNc3",
    "nHD",
    "nikt0",
    "nSD",
    "OFT",
    "OldT",
    "PANDEMONiUM",
    "PHOCiS",
    "PiGNUS",
    "PRODJi",
    "PSA",
    "R&H",
    "RARBG",
    "Rifftrax",
    "SANTi",
    "SasukeducK",
    "seedpool",
    "SEEDSTER",
    "ShAaNiG",
    "Sicario",
    "SP3LL",
    "SPx",
    "STUTTERSHIT",
    "TAoE",
    "TEKNO3D",
    "TGALAXY",
    "TGx",
    "tokar86a",
    "TORRENTGALAXY",
    "ToVaR",
    "TSP",
    "TSPxL",
    "UnKn0wn",
    "ViSION",
    "VN_Foxcore",
    "VXT",
    "WAF",
    "WKS",
    "x0r",
    "YIFY",
    "YTS",
    "YTS.MX",
    "ZR",
  ],
  notableMembers: ["kolt343 (Owner)", "toxxic (Admin)", "x64 (Admin)", "Zips (Admin)"],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.4,
    seedTimeHours: 72,
    loginIntervalDays: 90,
    fulfillmentPeriodHours: 504,
    hnrBanLimit: 5,
    fullRulesMarkdown: [
      "## Upload Rules, Slots & Trumping",
      "",
      "### Prohibited Content",
      "- Pre-retail content (screeners, telesyncs, CAMs, etc.). Officially released workprints allowed.",
      "- Releases from banned groups or containing malware.",
      "- RAR'd/archived releases. Extraneous files outside MKV (NFOs, samples, loose subs).",
      "- Invalid hybrids (improper video/audio splicing, injected DV/HDR10+ layer mismatches).",
      "- AI-generated/enhanced content (upscaled video, AI DV/HDR layers). Studio-retail AI processing is allowed.",
      "- XXX must not use Movies/TV category.",
      "",
      "### General Non-Disc Requirements",
      "- **Container:** MKV required. Exceptions: .ts for UHDTV/HDTV/SDTV, MP4 for DV Profile 5 WEB-DL, XviD/DivX only when no other version exists.",
      "- **Audio:** LPCM 3.0+ → DTS-HD MA or TrueHD + compat track. LPCM 2.0 → FLAC 2.0. No FLAC for multi-channel 3.0+ (except anime). Each TrueHD must include DD core. One default audio track.",
      "- **Allowed audio:** Original language (first/default), English dub if non-English, original mixes/remixes, commentaries, interviews, novelty tracks, isolated score.",
      "- **Subtitles:** English sub required for non-English titles without English dub (set Default: Yes). Forced subs only for original language (Forced: Yes, Default: No). English first, then alphabetical.",
      "",
      "### Full Discs",
      "- BDMV, HDDVD_TS, VIDEO_TS, ISO (3D only). Copy protection/region lock removed. Unmodified and complete.",
      "- BDInfo required for BD/HD-DVD. IFO + VOB MediaInfo for DVDs.",
      "- Unlimited slots (different content/region). Cannot be trumped by other formats.",
      "",
      "### Remuxes",
      "- Retail assets only, untouched except: framerate adjustment for audio sync, video/audio splicing for hybrids (with proof), subtitle re-timing/tone-mapping.",
      "- Hybrid DV/HDR10+ remuxes get dedicated slot alongside disc-sourced. Must include grade check + HDR10+ plot.",
      "- Trumpable by: superior source, additional assets (commentary, isolated score, English dub), named chapters from retail, defective streams, missing English PGS sub, missing chapters.",
      "",
      "### Encodes",
      "- Must include encode settings in MediaInfo. CRF or 2-pass VBR. Retail untouched source. Black bars cropped.",
      "- Codecs: x264, x265, or AV1. Min 720p (unless source is lower). **720p must use x264 only.**",
      "- **1080p:** Lossy codec for multi-channel 3.0+ main audio. FLAC only for 1.0/2.0 (24-bit dithered to 16-bit). Lossy for commentary/isolated score.",
      "- AV1 has separate slots from x265 at each resolution.",
      "",
      "### WEB-DLs",
      "- MKV (or MP4 for DV Profile 5). Include all retail subtitles where feasible.",
      "- 1 slot per provider per resolution/HDR format. One additional 2160p slot for lossless audio regardless of provider.",
      "",
      "### WEBRips",
      "- WEB-DL always retains slot. WEBRip gets additional slot only with proof of visual improvement via comparisons.",
      "",
      "### Slots by Resolution",
      "- **SD:** Only if no HD retail source exists. 1 WEB-DL per provider, 1 DVD Remux slot.",
      "- **720p:** 1 WEB-DL per provider (H.264 only). x264 encodes only.",
      "- **1080p:** 1 WEB-DL per provider per format (H.264 / DV H.265 / HDR H.265). Encodes coexist if distinct. 1 Remux slot.",
      "- **2160p:** 1 WEB-DL per provider per format. Encodes coexist if distinct. 1 SDR Remux + 1 DV/HDR Remux + 1 Hybrid DV/HDR10+ Remux slot.",
      "",
      "### General Trumping",
      "- REPACK/PROPER trumps original. DVD Remux trumps DVDRip. Season packs trump individual episodes.",
      "- Dead torrents (0 seeders) trumpable by equivalent or better release.",
      "- Foreign overlays on English-language titles are trumpable. Modified folder/file names are trumpable.",
      "- SDR, HDR, HDR10+, DV each have separate slots. 3D has separate slots. Alternate cuts get separate slots if differences documented.",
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
    userCount: 13129,
    activeUsers: 4345,
    torrentCount: 128684,
    seedSize: "2.39 PiB",
    statsUpdatedAt: "2026-03-10",
  },
}
