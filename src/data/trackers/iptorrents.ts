// src/data/trackers/iptorrents.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3

export const iptorrents: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "iptorrents",
  name: "IPTorrents",
  abbreviation: "IPT",
  url: "https://iptorrents.com",
  description:
    "General tracker with a controversial reputation. Extremely large userbase. Content quality can be inconsistent.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "iptorrents",
  apiPath: "/profile",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "General",
  contentCategories: ["Movies", "TV", "Games", "Music", "Apps", "Books"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#e74c3c",
  logo: "/tracker-logos/iptorrents_logo.png",
  bonusName: "Bonus Points",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",
  announceHosts: ["bgp.technology", "empirehost.me", "stackoverflow.tech"],

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "IPTorrents class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "User is the default class and Leech is a demotion state.",
  ],
  userClasses: [
    {
      name: "Peasant",
      requirements:
        "Ratio below 0.30 with over 1 GB downloaded for 1 week. Warned to correct the ratio",
      perks: [{ type: "custom", label: "Seeding only" }],
      outsideLadder: "below",
    },
    {
      name: "User",
      requirements: "Default class for new members",
    },
    {
      name: "Power User",
      requirements: "4 weeks, 50 GB up, ratio ≥ 1.05. Automatic; demoted if ratio drops below 0.95",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ipt-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 28, scope: "account", label: "At least 4 weeks registered" },
          { kind: "numeric", id: "ipt-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * GiB, scope: "account", unitReading: "conservative", label: "At least 50 GiB uploaded" },
          { kind: "numeric", id: "ipt-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
        ],
      },
      perks: [
        { type: "custom", label: "Make requests, view the Top 10" },
        { type: "custom", label: "Apply for Uploader" },
      ],
    },
    {
      name: "VIP",
      requirements: "Assigned to the best of the best, or given on donation. Begging disqualifies",
      perks: [
        { type: "custom", label: "Power User privileges, Elite Member of IPT" },
        { type: "hnr-immune", label: "Immune to H&R warnings during VIP; cleared on donation" },
      ],
      outsideLadder: "above",
    },
    {
      name: "Uploader",
      requirements: "Appointed by staff",
      perks: [
        { type: "upload", label: "Upload rights" },
        { type: "custom", label: "Immune to automatic demotion" },
        { type: "custom", label: "More forums, peer lists on non-anonymous torrents" },
      ],
      outsideLadder: "above",
    },
    {
      name: "TCM/TDE",
      requirements: "Appointed by staff. Do not ask",
      perks: [{ type: "custom", label: "Staff: edit comments (TCM) or torrents (TDE)" }],
      outsideLadder: "above",
    },
    {
      name: "Moderator",
      requirements: "Appointed by staff",
      perks: [
        { type: "custom", label: "Edit and delete torrents, moderate comments, disable accounts" },
      ],
      outsideLadder: "above",
    },
    {
      name: "Administrator",
      requirements: "Staff",
      perks: [{ type: "custom", label: "Can do just about anything" }],
      outsideLadder: "above",
    },
    {
      name: "IPT Gods",
      requirements: "Staff leaders",
      outsideLadder: "above",
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  // faq #26: accounts are pruned after 1 month without a visit (User) or 3
  // months (Power User); /rules says every 89 days for all members. The User
  // figure is used, since warning early is the safe direction.
  rules: {
    minimumRatio: 1.0,
    seedTimeHours: 336,
    loginIntervalDays: 30,
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: false,
  profileUrlPattern: "/u/{id}",
}
