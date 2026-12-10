// src/data/trackers/reelflix.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

export const reelflix: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "reelflix",
  name: "ReelFliX",
  abbreviation: "RFX",
  url: "https://reelflix.cc",
  description:
    "General movie and TV tracker with a focus on high-quality encodes and a streamlined browsing experience.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Movies / TV",
  contentCategories: ["Movies", "TV"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#e50914",
  logo: "/tracker-logos/reelflix_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",
  announceHosts: ["reelflix.cc", "reelflix.xyz"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. Uploader is a role, not an earned promotion rung.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "ReelFliX class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Uploader is a granted role with a 30-day upload count the app cannot see, so it is outside the earned ladder.",
  ],
  userClasses: [
    { name: "Leech", requirements: "Timeout zone — DL Slots: 0", outsideLadder: "below" },
    {
      name: "User",
      requirements: "Upload ≥ 50 GiB; Ratio ≥ 0.80 — DL Slots: 1",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-user-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * GiB, scope: "account", label: "At least 50 GiB uploaded" },
          { kind: "numeric", id: "rfx-user-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.8, scope: "account", label: "Ratio at least 0.80" },
        ],
      },
    },
    {
      name: "Member",
      requirements:
        "Upload ≥ 100 GiB; Ratio ≥ 0.90; Age ≥ 5 days; Avg. seedtime ≥ 1 day — DL Slots: 5",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-member-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "At least 100 GiB uploaded" },
          { kind: "numeric", id: "rfx-member-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.9, scope: "account", label: "Ratio at least 0.90" },
          { kind: "numeric", id: "rfx-member-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 days registered" },
          { kind: "numeric", id: "rfx-member-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 1 * DAY, scope: "account", label: "Average seed time at least 1 day" },
        ],
      },
    },
    {
      name: "Pro",
      requirements:
        "Upload ≥ 500 GiB; Ratio ≥ 1.00; Age ≥ 14 days; Avg. seedtime ≥ 5 days — DL Slots: 10, Request Torrents",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-pro-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
          { kind: "numeric", id: "rfx-pro-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.00" },
          { kind: "numeric", id: "rfx-pro-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "At least 14 days registered" },
          { kind: "numeric", id: "rfx-pro-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 5 * DAY, scope: "account", label: "Average seed time at least 5 days" },
        ],
      },
    },
    {
      name: "Expert",
      requirements:
        "Upload ≥ 1 TiB; Ratio ≥ 1.10; Age ≥ 30 days; Avg. seedtime ≥ 15 days — DL Slots: ∞, Request Torrents, Torrent Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-expert-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "rfx-expert-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.1, scope: "account", label: "Ratio at least 1.10" },
          { kind: "numeric", id: "rfx-expert-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 30 days registered" },
          { kind: "numeric", id: "rfx-expert-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 15 * DAY, scope: "account", label: "Average seed time at least 15 days" },
        ],
      },
    },
    {
      name: "Elite",
      requirements:
        "Upload ≥ 2.5 TiB; Ratio ≥ 1.20; Age ≥ 90 days; Avg. seedtime ≥ 30 days — Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-elite-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 2.5 * TiB, scope: "account", label: "At least 2.5 TiB uploaded" },
          { kind: "numeric", id: "rfx-elite-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.2, scope: "account", label: "Ratio at least 1.20" },
          { kind: "numeric", id: "rfx-elite-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 90 days registered" },
          { kind: "numeric", id: "rfx-elite-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time at least 30 days" },
        ],
      },
    },
    {
      name: "Distributor",
      requirements:
        "Upload ≥ 5 TiB; Ratio ≥ 1.25; Age ≥ 180 days; Avg. seedtime ≥ 45 days; Seedsize ≥ 1 TiB — Refundable, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-distributor-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "rfx-distributor-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.25, scope: "account", label: "Ratio at least 1.25" },
          { kind: "numeric", id: "rfx-distributor-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 180 days registered" },
          { kind: "numeric", id: "rfx-distributor-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 45 * DAY, scope: "account", label: "Average seed time at least 45 days" },
          { kind: "numeric", id: "rfx-distributor-seedsize", metric: "seedSizeBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "Seed size at least 1 TiB" },
        ],
      },
    },
    {
      name: "Curator",
      requirements:
        "Upload ≥ 10 TiB; Ratio ≥ 1.50; Age ≥ 365 days; Avg. seedtime ≥ 90 days; Seedsize ≥ 2.5 TiB — 25% Freeleech, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-curator-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "At least 10 TiB uploaded" },
          { kind: "numeric", id: "rfx-curator-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.50" },
          { kind: "numeric", id: "rfx-curator-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 365 days registered" },
          { kind: "numeric", id: "rfx-curator-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 90 * DAY, scope: "account", label: "Average seed time at least 90 days" },
          { kind: "numeric", id: "rfx-curator-seedsize", metric: "seedSizeBytes", comparison: "gte", requiredValue: 2.5 * TiB, scope: "account", label: "Seed size at least 2.5 TiB" },
        ],
      },
    },
    {
      name: "Archivist",
      requirements:
        "Upload ≥ 25 TiB; Ratio ≥ 1.75; Age ≥ 730 days; Avg. seedtime ≥ 180 days; Seedsize ≥ 5 TiB — 50% Freeleech, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "rfx-archivist-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "At least 25 TiB uploaded" },
          { kind: "numeric", id: "rfx-archivist-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.75, scope: "account", label: "Ratio at least 1.75" },
          { kind: "numeric", id: "rfx-archivist-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 730, scope: "account", label: "At least 730 days registered" },
          { kind: "numeric", id: "rfx-archivist-seedtime", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 180 * DAY, scope: "account", label: "Average seed time at least 180 days" },
          { kind: "numeric", id: "rfx-archivist-seedsize", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size at least 5 TiB" },
        ],
      },
    },
    {
      name: "Uploader",
      requirements:
        "Upload ≥ 500 GiB; Ratio ≥ 1.00; Age ≥ 14 days; Avg. seedtime ≥ 5 days; ≥ 25 uploads in last 30 days — Double Upload, Refundable, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      outsideLadder: "above",
    },
    {
      name: "Celebrity",
      requirements:
        "Staff — internal / staff from other respected trackers. Refundable, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      outsideLadder: "above",
    },
    {
      name: "Legend",
      requirements:
        "Staff — former internal / staff. 100% Freeleech, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      outsideLadder: "above",
    },
    {
      name: "Internal",
      requirements:
        "Staff — internal release group members of ReelFliX. 100% Freeleech, Send Invite, Invite Forums, Request Torrents, Torrent Mod Bypass",
      outsideLadder: "above",
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.8,
    seedTimeHours: 72,
    loginIntervalDays: 90,
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/users/{username}",
}
