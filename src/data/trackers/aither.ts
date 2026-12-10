// src/data/trackers/aither.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

export const aither: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "aither",
  name: "Aither",
  abbreviation: "ATH",
  url: "https://aither.cc",
  description:
    "General private tracker with a focus on high-quality encodes and a welcoming community. Known for its active forums and generous bonus system.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "General / HD content",
  contentCategories: ["Movies", "TV", "Sports"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#00d4ff",
  logo: "/tracker-logos/aither_logo.svg",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "aither",
  statusPageUrl: "https://status.aither.cc/status/aither",
  announceHosts: ["aither.cc"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. Every rung's upload-or-seed-size alternative is an any-of
  // group inside the all-of group.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "Aither class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. All comparisons are at least, and 1 month/year is read as 30/365 days.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Staff-assigned classes are outside the earned ladder.",
  ],
  userClasses: [
    // Dynamic. upload/seed-based
    {
      name: "Leech",
      requirements: "Ratio below 0.4 — download privileges revoked",
      outsideLadder: "below",
    },
    {
      name: "Phobos",
      requirements: "Ratio ≥ 0.4. 4 download slots",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ath-phobos-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
        ],
      },
    },
    {
      name: "Harmonia",
      requirements:
        "Upload ≥ 500 GiB or seed size ≥ 1 TiB, ratio ≥ 0.6, age ≥ 1 month. 10 download slots",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-harmonia-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
              { kind: "numeric", id: "ath-harmonia-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "Seed size at least 1 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-harmonia-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.6" },
          { kind: "numeric", id: "ath-harmonia-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
        ],
      },
    },
    {
      name: "Zeus",
      requirements:
        "Upload ≥ 2 TiB or seed size ≥ 2 TiB, ratio ≥ 0.6, age ≥ 3 months, avg seedtime ≥ 10 days. 25 download slots",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-zeus-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 2 * TiB, scope: "account", label: "At least 2 TiB uploaded" },
              { kind: "numeric", id: "ath-zeus-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 2 * TiB, scope: "account", label: "Seed size at least 2 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-zeus-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.6, scope: "account", label: "Ratio at least 0.6" },
          { kind: "numeric", id: "ath-zeus-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "ath-zeus-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 10 * DAY, scope: "account", label: "Average seed time at least 10 days" },
        ],
      },
    },
    {
      name: "Helios",
      requirements:
        "Upload ≥ 5 TiB or seed size ≥ 5 TiB, ratio ≥ 0.8, age ≥ 6 months, avg seedtime ≥ 20 days, 1+ upload. 50 download slots, invite sending",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-helios-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
              { kind: "numeric", id: "ath-helios-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size at least 5 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-helios-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.8, scope: "account", label: "Ratio at least 0.8" },
          { kind: "numeric", id: "ath-helios-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "ath-helios-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 20 * DAY, scope: "account", label: "Average seed time at least 20 days" },
          { kind: "numeric", id: "ath-helios-uploads", metric: "uploads", comparison: "gte", requiredValue: 1, scope: "account", label: "At least 1 upload" },
        ],
      },
    },
    {
      name: "Prometheus",
      requirements:
        "Upload ≥ 10 TiB or seed size ≥ 10 TiB, ratio ≥ 1.0, age ≥ 8 months, avg seedtime ≥ 45 days, 5+ uploads. Invite forum",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-prometheus-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "At least 10 TiB uploaded" },
              { kind: "numeric", id: "ath-prometheus-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size at least 10 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-prometheus-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.0" },
          { kind: "numeric", id: "ath-prometheus-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 240, scope: "account", label: "At least 8 months registered" },
          { kind: "numeric", id: "ath-prometheus-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 45 * DAY, scope: "account", label: "Average seed time at least 45 days" },
          { kind: "numeric", id: "ath-prometheus-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
        ],
      },
    },
    {
      name: "Oceanus",
      requirements:
        "Upload ≥ 20 TiB or seed size ≥ 20 TiB, ratio ≥ 1.5, age ≥ 1 year, avg seedtime ≥ 2 months, 10+ uploads. Torrent mod bypass",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-oceanus-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "At least 20 TiB uploaded" },
              { kind: "numeric", id: "ath-oceanus-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "Seed size at least 20 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-oceanus-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.5" },
          { kind: "numeric", id: "ath-oceanus-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "ath-oceanus-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time at least 2 months" },
          { kind: "numeric", id: "ath-oceanus-uploads", metric: "uploads", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 uploads" },
        ],
      },
    },
    {
      name: "Gigantes",
      requirements:
        "Upload ≥ 40 TiB or seed size ≥ 40 TiB, ratio ≥ 1.5, age ≥ 1y 3m, avg seedtime ≥ 3 months, 15+ uploads. Freeleech",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-gigantes-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 40 * TiB, scope: "account", label: "At least 40 TiB uploaded" },
              { kind: "numeric", id: "ath-gigantes-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 40 * TiB, scope: "account", label: "Seed size at least 40 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-gigantes-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.5" },
          { kind: "numeric", id: "ath-gigantes-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 455, scope: "account", label: "At least 1 year 3 months registered" },
          { kind: "numeric", id: "ath-gigantes-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 3 months" },
          { kind: "numeric", id: "ath-gigantes-uploads", metric: "uploads", comparison: "gte", requiredValue: 15, scope: "account", label: "At least 15 uploads" },
        ],
      },
    },
    {
      name: "Titan",
      requirements:
        "Upload ≥ 100 TiB or seed size ≥ 65 TiB, ratio ≥ 2.0, age ≥ 2 years, avg seedtime ≥ 6 months, 20+ uploads. Freeleech, H&R immune",
      structured: {
        mode: "all",
        conditions: [
          {
            mode: "any",
            conditions: [
              { kind: "numeric", id: "ath-titan-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
              { kind: "numeric", id: "ath-titan-seed", metric: "seedSizeBytes", comparison: "gte", requiredValue: 65 * TiB, scope: "account", label: "Seed size at least 65 TiB" },
            ],
          },
          { kind: "numeric", id: "ath-titan-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.0" },
          { kind: "numeric", id: "ath-titan-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 730, scope: "account", label: "At least 2 years registered" },
          { kind: "numeric", id: "ath-titan-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 180 * DAY, scope: "account", label: "Average seed time at least 6 months" },
          { kind: "numeric", id: "ath-titan-uploads", metric: "uploads", comparison: "gte", requiredValue: 20, scope: "account", label: "At least 20 uploads" },
        ],
      },
    },
    // Staff-assigned
    {
      name: "Junior Uploader",
      requirements: "Staff — junior role model uploader. Torrent mod bypass",
      outsideLadder: "above",
    },
    {
      name: "Uploader",
      requirements: "Staff — role model uploader. Freeleech, H&R immune",
      outsideLadder: "above",
    },
    {
      name: "Typhon",
      requirements: "Staff — deemed worthy. Freeleech, 2x upload, H&R immune",
      outsideLadder: "above",
    },
    {
      name: "Contributor",
      requirements: "Staff — contributes work to Aither. Freeleech, H&R immune",
      outsideLadder: "above",
    },
    {
      name: "Trustee",
      requirements: "Staff — friends of the site. Freeleech, H&R immune",
      outsideLadder: "above",
    },
    {
      name: "Internal",
      requirements: "Staff — internal release group members. Freeleech, H&R immune",
      outsideLadder: "above",
    },
    {
      name: "FLS",
      requirements: "Staff — front line support. Unlimited download slots",
      outsideLadder: "above",
    },
    {
      name: "Editor",
      requirements: "Staff — fixes torrent pages and handles reports. Unlimited download slots",
      outsideLadder: "above",
    },
    {
      name: "Torrent Moderator",
      requirements: "Staff — moderates torrent queue. Unlimited download slots",
      outsideLadder: "above",
    },
  ],
  releaseGroups: [
    { name: "ATELiER", description: "Main house group — high-quality 1080p encodes and remuxes" },
    { name: "Kitsune", description: "Primary — WEB-DL" },
    {
      name: "MainFrame",
      description: "Primary — 2160p encodes, secondary 1080p encodes and remuxes",
    },
    { name: "NAN0", description: "Primary — anime full discs and remuxes, secondary x265 encodes" },
    { name: "ARTiCUN0" },
    { name: "Dooky" },
    { name: "Headpatter", description: "Anime remux and encode" },
    { name: "PiRAMiDHEAD", description: "High-quality multi-source remuxes" },
    { name: "VaLTiEL", description: "Blu-ray and DVD full discs" },
    { name: "WiTCHCRAFT", description: "Obscure, indie, and arthouse WEB-DL content" },
  ],
  bannedGroups: [
    "4K4U",
    "afm72",
    "Alcaide_Kira",
    "AROMA",
    "Bandi",
    "BeechyBoy",
    "ben the men",
    "BiTOR",
    "Bluespots",
    "BOLS",
    "Chivaman",
    "CREATiVE24",
    "d3g",
    "DepraveD",
    "edge2020",
    "EMBER",
    "EVO",
    "FGT",
    "Flights",
    "FreetheFish",
    "Garshasp",
    "Ghost",
    "Grym",
    "HDS",
    "HDT",
    "Hi10",
    "HiQVE",
    "ImE",
    "ION10",
    "iVy",
    "Judas",
    "LAMA",
    "Langbard",
    "LION",
    "MeGusta",
    "MONOLITH",
    "MRCS",
    "NaNi",
    "Natty",
    "nikt0",
    "noxxus",
    "OEPlus",
    "OFT",
    "OsC",
    "Panda",
    "PANDEMONiUM",
    "PHOCiS",
    "PiRaTeS",
    "PYC",
    "QxR",
    "r00t",
    "Ralphy",
    "RARBG",
    "RCVR",
    "RetroPeeps",
    "RZeroX",
    "SAMPA",
    "SasukeducK",
    "Sicario",
    "SiCFoI",
    "Silence",
    "SkipTT",
    "SM737",
    "SPDVD",
    "STUTTERSHIT",
    "SWTYBLZ",
    "t3nzin",
    "TAoE",
    "TEKNO3D",
    "Telly",
    "TGx",
    "Tigole",
    "TSP",
    "TSPxL",
    "TWA",
    "UnKn0wn",
    "VDON",
    "VXT",
    "Vyndros",
    "W32",
    "Weasley[HONE]",
    "Will1869",
    "WKS",
    "x0r",
    "YAWNiX",
    "YIFY",
    "YTS",
    "YTS.MX",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.4,
    seedTimeHours: 120,
    loginIntervalDays: 90,
    fulfillmentPeriodHours: 480,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Must seed for 5 days (120h) after downloading ≥ 20% of a torrent",
      "- Seedtime must be completed within 20 days (don't need to seed 24/7)",
      "- Seedtime applies to ALL torrents including freeleech",
      "- Seedtime starts counting at 100% downloaded — partial downloads not recommended",
      "- H&R warnings expire after 14 days or once seeded off, but remain in history",
      "- 3 active H&R warnings → download privileges revoked",
      "- Minimum ratio: 0.4 — falling below revokes download privileges",
      "- Filled requests require extended 10-day seedtime",
      "- BON earned for seeding beyond required time",
      "- Seeding from Debrid services is not allowed",
      "",
      "## Account Inactivity",
      "",
      "- Must login once every 90 days to prevent account disable",
      "- Disabled accounts: limited browsing, no download/upload — must submit recovery request for staff review",
      "- Pruned accounts: soft-deleted after extended disable period without reactivation — cannot login",
      "",
      "## H&R Warnings",
      "",
      "- Pre-warning PM sent first, giving extra days to resume seeding before actual warning",
      "- 24/7 seeding not required — breaks are fine as long as total seedtime is met",
      "- Partial downloads not supported and will likely result in H&R warning",
      "",
      "## General Rules",
      "",
      "- One account per person per lifetime",
      "- English only for public chats, posts, and comments",
      "- Internal releases cannot be uploaded to other trackers during countdown period",
      "- Uploading Aither content to public trackers, Usenet, or DDL sites is prohibited",
      "- No modified torrent clients; no stat manipulation (immediate ban)",
      "- Bad behavior on other trackers may result in Aither account action",
      "",
      "## Inviting",
      "",
      "- You are responsible for your invitees",
      "- Accounts associated with invite trading → banned",
      "- Offering invites in public places or other tracker forums → prohibited",
      "",
      "## Upload Rules",
      "",
      "- Only Movies/TV Shows listed on TMDB",
      "- No extra files (NFOs, samples, screenshots, subs), no archives/RAR",
      "- No pre-releases, bootlegs, CAM, TS, TC, R5, DVDScr",
      "- No retagged releases, fan edits, non-official upscales, movie packs",
      "- No modified/DIY full discs; no social media or non-paywalled YouTube content",
      "- Must include 3+ screenshots and MediaInfo (BDInfo for full discs)",
      "- Main audio must be original language + optional English dub",
      "- DD compatibility track required for every TrueHD audio track",
      "- English subtitles required if no English audio and main audio is non-English",
      "- Encoding settings must be included for encode uploads",
      "- Multi-season packs (S01-S05 in single torrent) not allowed for TV",
      "- Do not modify file/folder names or container formats from original release",
      "",
      "## Requests",
      "",
      "- One title per request; single TV episodes only for airing seasons",
      "- Requester must download and seed filled requests for 10 days",
      "- Claims must be fulfilled within 7 days",
      "- Unfilled requests older than 1 year auto-pruned",
      "- Pending requests auto-approved after 3 weeks",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/users/{username}",
}
