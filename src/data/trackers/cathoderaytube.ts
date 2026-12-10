// src/data/trackers/cathoderaytube.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4

export const cathoderaytube: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "cathoderaytube",
  name: "Cathode-Ray.Tube",
  abbreviation: "CRT",
  url: "https://cathode-ray.tube",
  description:
    "Niche tracker dedicated to classic and retro television content. Specializes in older TV series, public broadcasts, and hard-to-find vintage programming.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "luminance",
  apiPath: "/user.php",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Classic / Retro TV",
  contentCategories: ["TV"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#22d3ee",
  logo: "/tracker-logos/cathoderaytube_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",
  announceHosts: ["cathode-ray.tube"],
  bonusName: "Credits",

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "Cathode-Ray.Tube class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. One week is read as 7 days.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
  ],
  userClasses: [
    {
      name: "Nostalgic Newcomer",
      requirements:
        "Starting class. Needs torrent activity within 30 days of joining or the account is disabled",
    },
    {
      name: "Retro Rookie",
      requirements: "4 weeks, 100 GiB up, 1 forum post, ratio ≥ 1.0",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "crt-rookie-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 28, scope: "account", label: "At least 4 weeks registered" },
          { kind: "numeric", id: "crt-rookie-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "At least 100 GiB uploaded" },
          { kind: "numeric", id: "crt-rookie-posts", metric: "forumPosts", comparison: "gte", requiredValue: 1, scope: "account", label: "At least 1 forum post" },
          { kind: "numeric", id: "crt-rookie-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.0" },
        ],
      },
    },
    {
      name: "Classics Collector",
      requirements: "8 weeks, 1 TiB up, 10 forum posts, ratio ≥ 1.25",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "crt-collector-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 56, scope: "account", label: "At least 8 weeks registered" },
          { kind: "numeric", id: "crt-collector-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "crt-collector-posts", metric: "forumPosts", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 forum posts" },
          { kind: "numeric", id: "crt-collector-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.25, scope: "account", label: "Ratio at least 1.25" },
        ],
      },
    },
    {
      name: "Analog Ace",
      requirements: "16 weeks, 5 TiB up, 5 uploads, 20 forum posts, ratio ≥ 1.5",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "crt-ace-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 112, scope: "account", label: "At least 16 weeks registered" },
          { kind: "numeric", id: "crt-ace-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "crt-ace-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
          { kind: "numeric", id: "crt-ace-posts", metric: "forumPosts", comparison: "gte", requiredValue: 20, scope: "account", label: "At least 20 forum posts" },
          { kind: "numeric", id: "crt-ace-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.5, scope: "account", label: "Ratio at least 1.5" },
        ],
      },
    },
    {
      name: "Monochrome Master",
      requirements: "32 weeks, 15 TiB up, 15 uploads, 30 forum posts, ratio ≥ 2.0",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "crt-master-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 224, scope: "account", label: "At least 32 weeks registered" },
          { kind: "numeric", id: "crt-master-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 15 * TiB, scope: "account", label: "At least 15 TiB uploaded" },
          { kind: "numeric", id: "crt-master-uploads", metric: "uploads", comparison: "gte", requiredValue: 15, scope: "account", label: "At least 15 uploads" },
          { kind: "numeric", id: "crt-master-posts", metric: "forumPosts", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 30 forum posts" },
          { kind: "numeric", id: "crt-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.0" },
        ],
      },
    },
    {
      name: "Vintage Virtuoso",
      requirements: "64 weeks, 25 TiB up, 25 uploads, 50 forum posts, ratio ≥ 2.5",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "crt-virtuoso-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 448, scope: "account", label: "At least 64 weeks registered" },
          { kind: "numeric", id: "crt-virtuoso-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "At least 25 TiB uploaded" },
          { kind: "numeric", id: "crt-virtuoso-uploads", metric: "uploads", comparison: "gte", requiredValue: 25, scope: "account", label: "At least 25 uploads" },
          { kind: "numeric", id: "crt-virtuoso-posts", metric: "forumPosts", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 forum posts" },
          { kind: "numeric", id: "crt-virtuoso-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.5, scope: "account", label: "Ratio at least 2.5" },
        ],
      },
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0,
    seedTimeHours: 0,
    loginIntervalDays: 0,
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: true,
  warningNote: "Unverified. Not tested against a live account.",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: false,
  profileUrlPattern: "/user.php?id={id}",
}
