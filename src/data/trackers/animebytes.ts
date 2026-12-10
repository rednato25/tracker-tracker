// src/data/trackers/animebytes.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4

export const animebytes: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "animebytes",
  name: "AnimeBytes",
  abbreviation: "AB",
  url: "https://animebytes.tv",
  description:
    "Huge archive of anime with great retention. Organization isn't as good as many other top trackers.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "animebytes",
  apiPath: "/api/stats/personal",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Anime",
  contentCategories: ["Anime", "Manga", "Music"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#ff7043",
  logo: "/tracker-logos/animebytes_logo.png",
  bonusName: "Yen",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "anime-bytes",
  statusPageUrl: "https://status.animebytes.tv/",

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. User stays text-only because of the non-freeleech snatch.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "AnimeBytes class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. One week is read as 7 days and one month as 30 days.",
  },
  rankUnresolved: [
    "User needs one non-freeleech snatch; the app cannot tell freeleech snatches apart, so User stays text-only.",
    "The class list was not re-read from the site; thresholds come from the registry text.",
  ],
  userClasses: [
    {
      name: "Aka-chan",
      requirements: "Default class for new members",
      perks: [{ type: "custom", label: "Basic site features" }],
    },
    {
      name: "User",
      requirements: "1 week, 10.5 GB up, one non-freeleech torrent snatched, ratio ≥ 0.5",
      perks: [
        { type: "invite", label: "Send invites" },
        { type: "custom", label: "Create collages, edit Knowledge Base articles" },
        { type: "custom", label: "Self-manage Approved IPs" },
      ],
    },
    {
      name: "Power User",
      requirements: "2 weeks, 10 uploads, 25 GB up, ratio ≥ 0.7",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ab-power-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "At least 2 weeks registered" },
          { kind: "numeric", id: "ab-power-uploads", metric: "uploads", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 uploads" },
          { kind: "numeric", id: "ab-power-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * GiB, scope: "account", label: "At least 25 GiB uploaded" },
          { kind: "numeric", id: "ab-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.7, scope: "account", label: "Ratio at least 0.7" },
        ],
      },
      perks: [
        { type: "invite", label: "Power User and Invites forums, receive invites" },
        { type: "custom", label: "Exempt from inactivity pruning" },
        { type: "custom", label: "Notifications, user-based requests, forum signature" },
        { type: "custom", label: "Edit anime group info" },
      ],
    },
    {
      name: "Elite",
      requirements: "1 month, 50 uploads, 100 GB up, ratio ≥ 0.8",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ab-elite-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "ab-elite-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
          { kind: "numeric", id: "ab-elite-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * GiB, scope: "account", label: "At least 100 GiB uploaded" },
          { kind: "numeric", id: "ab-elite-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.8, scope: "account", label: "Ratio at least 0.8" },
        ],
      },
      perks: [
        { type: "custom", label: "Elite forum, #elite" },
        { type: "custom", label: "Edit music group info" },
      ],
    },
    {
      name: "Torrent Master",
      requirements: "3 months, 100 uploads, 500 GB up, ratio ≥ 0.9",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ab-master-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "ab-master-uploads", metric: "uploads", comparison: "gte", requiredValue: 100, scope: "account", label: "At least 100 uploads" },
          { kind: "numeric", id: "ab-master-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "At least 500 GiB uploaded" },
          { kind: "numeric", id: "ab-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.9, scope: "account", label: "Ratio at least 0.9" },
        ],
      },
      perks: [
        { type: "invite", label: "Send invites even above the user limit" },
        { type: "custom", label: "Torrent Master forum, moderate collages and screenshots" },
        { type: "custom", label: "Free custom title" },
      ],
    },
    {
      name: "Legend",
      requirements: "6 months, 500 uploads, 1 TB up, ratio ≥ 1.0",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "ab-legend-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "ab-legend-uploads", metric: "uploads", comparison: "gte", requiredValue: 500, scope: "account", label: "At least 500 uploads" },
          { kind: "numeric", id: "ab-legend-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "ab-legend-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.0, scope: "account", label: "Ratio at least 1.0" },
        ],
      },
      perks: [
        { type: "custom", label: "Legend forum, free custom icon, free requests" },
        { type: "custom", label: "Undisclosed perks" },
      ],
    },
    {
      name: "VIP",
      requirements: "Appointed by staff for significant contributions",
      perks: [
        { type: "invite", label: "Unlimited invites" },
        { type: "custom", label: "Undisclosed perks" },
      ],
      outsideLadder: "above",
    },
    {
      name: "Staff",
      requirements: "Current AnimeBytes staff",
      perks: [{ type: "custom", label: "Undisclosed perks and responsibilities" }],
      outsideLadder: "above",
    },
    { name: "Sensei", requirements: "Retired AnimeBytes staff", outsideLadder: "above" },
    {
      name: "Editor",
      requirements:
        "Secondary: 3+ months, actively contributes quality torrent information. Maintains descriptions and group/series pages",
      outsideLadder: "above",
    },
    {
      name: "Forum Staff",
      requirements:
        "Secondary: 3+ months, active on the forums and reports posts/threads. Moderates forum sections",
      outsideLadder: "above",
    },
    {
      name: "App Reviewer",
      requirements: "Secondary, undisclosed requirements. Reviews invite applications",
      outsideLadder: "above",
    },
    {
      name: "Torrent Support",
      requirements: "Secondary, undisclosed requirements. Assists staff with the torrents section",
      outsideLadder: "above",
    },
    {
      name: "First Line Support",
      requirements:
        "Secondary, undisclosed requirements. Assists staff with non-user-facing functions",
      outsideLadder: "above",
    },
    {
      name: "Community Celebrity",
      requirements: "Secondary: full staff at another tracker that meets AnimeBytes' requirements",
      perks: [
        { type: "invite", label: "Unlimited invites" },
        { type: "custom", label: "Community Celebrity forum" },
      ],
      outsideLadder: "above",
    },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.2,
    seedTimeHours: 72,
    loginIntervalDays: 90,
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: true,
  warningNote: "Unvalidated",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/user.php?id={id}",
}
