// src/data/trackers/orpheus.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3

export const orpheus: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "orpheus",
  name: "Orpheus",
  abbreviation: "OPS",
  url: "https://orpheus.network",
  description:
    "One of the largest private music trackers, with a big library and strict quality standards.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "gazelle",
  gazelleEnrich: true,
  apiPath: "/ajax.php",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Music",
  contentCategories: ["Music"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#1daf8b",
  logo: "/tracker-logos/orpheus_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "orpheus",
  statusPageUrl: "",
  announceHosts: ["opsfet.ch"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. The unique-group and perfect-FLAC classes stay text-only.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "Orpheus class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. One week is read as 7 days.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Power Torrent Master, Elite Torrent Master and Ultimate Torrent Master need unique-group or perfect-FLAC uploads, which the app cannot see, so they stay text-only.",
  ],
  userClasses: [
    {
      name: "User",
      requirements: "Default class for new members. Must stay active",
    },
    {
      name: "Member",
      requirements: "10 GiB up, ratio ≥ 0.7, 1 week. Demoted to User below ratio 0.60",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ops-member-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * GiB, scope: "account", label: "At least 10 GiB uploaded" },
          { kind: "numeric", id: "ops-member-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.7, scope: "account", label: "Ratio at least 0.7" },
          { kind: "numeric", id: "ops-member-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 7, scope: "account", label: "At least 1 week registered" },
        ],
      },
      perks: [
        { type: "custom", label: "Advanced Search, requests, buy invites" },
        { type: "custom", label: "Basic torrent editing, auto-subscribe to forums" },
      ],
    },
    {
      name: "Power User",
      requirements:
        "25 GiB up, ratio ≥ 1.05, 2 weeks, 5 uploads. Demoted to Member below ratio 0.95 or under 5 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ops-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * GiB, scope: "account", label: "At least 25 GiB uploaded" },
          { kind: "numeric", id: "ops-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          { kind: "numeric", id: "ops-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "At least 2 weeks registered" },
          { kind: "numeric", id: "ops-power-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
        ],
      },
      perks: [
        { type: "custom", label: "Immune to inactivity pruning" },
        { type: "custom", label: "Notifications, RSS, collector, collages" },
        { type: "custom", label: "Upload/download/bonus history, PU forums and IRC" },
      ],
    },
    {
      name: "Elite",
      requirements:
        "100 GiB up, ratio ≥ 1.05, 4 weeks, 50 uploads. Demoted to Member below ratio 0.95",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ops-elite-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "At least 100 GiB uploaded" },
          { kind: "numeric", id: "ops-elite-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          { kind: "numeric", id: "ops-elite-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 28, scope: "account", label: "At least 4 weeks registered" },
          { kind: "numeric", id: "ops-elite-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
        ],
      },
      perks: [
        { type: "custom", label: "Invitations and Elite forums and IRC" },
        { type: "custom", label: "Edit torrents, rename personal collages" },
      ],
    },
    {
      name: "Torrent Master",
      requirements:
        "500 GiB up, ratio ≥ 1.05, 8 weeks, 500 uploads. Demoted to Member below ratio 0.95",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ops-master-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
          { kind: "numeric", id: "ops-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          { kind: "numeric", id: "ops-master-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 56, scope: "account", label: "At least 8 weeks registered" },
          { kind: "numeric", id: "ops-master-uploads", metric: "uploads", comparison: "gte", requiredValue: 500, scope: "account", label: "At least 500 uploads" },
        ],
      },
      perks: [{ type: "custom", label: "TM forums and IRC, custom title on request" }],
    },
    {
      name: "Power Torrent Master",
      requirements:
        "500 GiB up, ratio ≥ 1.05, 8 weeks, uploads in 500 unique groups. Demoted to Member below ratio 0.95",
    },
    {
      name: "Elite Torrent Master",
      requirements:
        "500 GiB up, ratio ≥ 1.05, 8 weeks, 500 perfect (100% log) FLACs. Demoted to Member below ratio 0.95",
      perks: [
        { type: "invite", label: "Unlimited invites" },
        { type: "custom", label: "ETM forums and IRC, edit Missing Lineage flag" },
      ],
    },
    {
      name: "Ultimate Torrent Master",
      requirements:
        "2 TB OPS-only upload, ratio ≥ 1.05, 8 weeks, 2000 perfect FLACs (one 24-bit per edition, no web). Demoted to Member below ratio 0.95",
      perks: [{ type: "custom", label: "Search past page 20" }],
    },
    {
      name: "Interviewer",
      requirements: "Selected by staff to interview and invite new members",
      outsideLadder: "above",
    },
    {
      name: "VIP",
      requirements: "Extraordinary contributions. Asking disqualifies",
      outsideLadder: "above",
    },
    {
      name: "Legend",
      requirements: "Past staff",
      outsideLadder: "above",
    },
    {
      name: "Archive Team",
      requirements: "Maintains seeding on low-seeded and orphaned uploads",
      outsideLadder: "above",
    },
    {
      name: "Beta Team",
      requirements: "Beta testers",
      outsideLadder: "above",
    },
    {
      name: "Charlie Team",
      requirements: "Quality assurance",
      outsideLadder: "above",
    },
    {
      name: "Designer",
      requirements: "Stylesheets and art direction",
      outsideLadder: "above",
    },
    {
      name: "First-Line Support",
      requirements: "Day-to-day site tasks and user support",
      outsideLadder: "above",
    },
    {
      name: "Forum Moderator",
      requirements: "Staff: moderates forums and torrent comments",
      outsideLadder: "above",
    },
    {
      name: "Production Manager",
      requirements: "Staff: moderates torrents and site content, supports secondary classes",
      outsideLadder: "above",
    },
    {
      name: "Technician",
      requirements: "Staff: designs and writes the site code",
      outsideLadder: "above",
    },
    {
      name: "Sound Engineer",
      requirements: "Staff: designs and writes the site code",
      outsideLadder: "above",
    },
    {
      name: "Roadie",
      requirements: "Staff: in charge of everything",
      outsideLadder: "above",
    },
    {
      name: "Torrent Celebrity",
      requirements: "Approved staff of other trackers OPS works closely with",
      outsideLadder: "above",
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.6,
    seedTimeHours: 72,
    loginIntervalDays: 120,
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/user.php?id={id}",
}
