// src/data/trackers/myanonamouse.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3

export const myanonamouse: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "myanonamouse",
  name: "MyAnonaMouse",
  abbreviation: "MAM",
  url: "https://www.myanonamouse.net",
  description:
    "Book, audiobook, and comics tracker with an open interview for anyone who wants to join and an extremely friendly community.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "mam",
  apiPath: "/jsonLoad.php",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Books / Audiobooks",
  contentCategories: ["Books", "Audiobooks", "Comics"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#ec407a",
  logo: "/tracker-logos/myanonamouse_logo.png",
  bonusName: "Bonus",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "my-anona-mouse",
  statusPageUrl: "https://status.myanonamouse.net/",

  // ── Community ───────────────────────────────────────────────────────
  rankProgression: "mixed",
  rankRequirementsSource: {
    url: "https://www.myanonamouse.net/",
    title: "MyAnonaMouse FAQ: member and staff classes",
    accessedAt: "2026-11-11",
    sourceLastModified: null,
    verification: "published",
    note:
      "Read off the site's FAQ by the owner on 2026-11-11 while logged in. Power User promotion is automatic within 15 minutes, and a ratio below 2.0 demotes again.",
  },
  rankUnresolved: [
    "No earned ladder class is missing structured thresholds: User and Power User are the only stat-earned classes with published numbers.",
  ],
  userClasses: [
    { name: "Mouse", requirements: "Automatic demotion when the overall ratio drops below 1.0" },
    {
      name: "User",
      requirements: "Ratio above 1.0",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "mam-user-ratio", metric: "accountRatio", comparison: "gt", requiredValue: 1.0, scope: "account", label: "Ratio above 1.0" },
        ],
      },
    },
    {
      name: "Power User",
      requirements: "4 weeks membership, 25 GiB uploaded (store-bought upload counts), 2.0 ratio. Below 2.0 demotes again",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "mam-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 28, scope: "account", label: "At least 4 weeks registered" },
          { kind: "numeric", id: "mam-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * GiB, scope: "account", label: "At least 25 GiB uploaded" },
          { kind: "numeric", id: "mam-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 2.0, scope: "account", label: "Ratio at least 2.0" },
        ],
      },
    },
    { name: "Star", requirements: "Donor", outsideLadder: "above" },
    {
      name: "VIP",
      requirements: "Bonus points or donation (requires Power User first)",
      outsideLadder: "above",
    },
    {
      name: "Elite VIP",
      requirements: "Granted automatically after donating 100 EUR, or at staff discretion",
      outsideLadder: "above",
    },
    {
      name: "Elite",
      requirements: "Recognised by staff for something special",
      outsideLadder: "above",
    },
    { name: "Supporter", requirements: "Continuous supporter", outsideLadder: "above" },
    { name: "Mouseketeer", requirements: "Retired staff", outsideLadder: "above" },
    {
      name: "Uploader",
      requirements: "Chosen by senior staff for consistent high-quality uploads; immune to automatic demotion",
      outsideLadder: "above",
    },
  ],
  stats: {
    userCount: 114812,
    torrentCount: 1128625,
    statsUpdatedAt: "2026-03-26",
  },
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  // Public rules.php, read 2026-12-10.
  rules: {
    requiredAccountRatio: 1.0,
    requiredTorrentRatio: 0,
    minimumRatio: 1.0,
    seedTimeHours: 72,
    loginIntervalDays: 120,
    fulfillmentPeriodHours: 720,
    fullRulesMarkdown: [
      "## Ratio and seeding",
      "",
      "- Keep a global ratio of at least 1.0.",
      "- Seed every downloaded torrent for 72 hours within 30 days. The clock starts after the download completes and need not be continuous.",
      "- Partials are not allowed: download the whole torrent even if you only want one file. A partial torrent is treated as unsatisfied.",
      "- Unsatisfied limits: New Members 20, User 50, Power User 100, VIP 150, above VIP 200. Going over blocks downloads for up to 24 hours after a slot frees up.",
      "",
      "## Accounts and automation",
      "",
      "- One account per person and per IP address. Members sharing an IP must share an account.",
      "- Seedboxes and VPNs must be reported to staff. The VPN must not be browser-only, must keep a semi-stable IP, and TOR is forbidden.",
      "- Do not automate or scrape any site function except the documented API. Do not share login credentials.",
      "- Park your account if you will be away; inactive accounts are disabled.",
      "",
      "## Community",
      "",
      "- English only in public chat, forums, comments and IRC.",
      "- No offensive language or hate speech, no invite trading or selling, and no requests for Karma, invites or torrents outside the proper page.",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: false,
  profileUrlPattern: "",
}
