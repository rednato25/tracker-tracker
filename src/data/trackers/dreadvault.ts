// src/data/trackers/dreadvault.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const TiB = 1024 ** 4
const DAY = 86_400

export const dreadvault: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "dreadvault",
  name: "DreadVault",
  abbreviation: "DV",
  url: "https://dreadvault.org",
  description: "Private tracker for horror movies and TV.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "Horror content",
  contentCategories: ["Movies", "TV", "Books", "Music"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#d40207",
  logo: "/tracker-logos/dreadvault_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: "https://dreadvault.org/",
    title: "DreadVault Groups page",
    accessedAt: "2026-11-11",
    sourceLastModified: null,
    verification: "published",
    note:
      "Read off the site's Groups page by the owner on 2026-11-11 while logged in. Every threshold is at least. UNIT3D counts a month as 30 days and a year as 365.",
  },
  rankUnresolved: [
    "Seed size, average seed time and the upload count are not in the UNIT3D API. They come from the opt-in profile page read and stay unknown without it.",
    "TiB text is read as written.",
    "VIP, patron and staff-assigned classes are outside the earned ladder.",
    "The Groups page lists a 0.60 minimum ratio on Leech and none on User; the site-wide minimum ratio below comes from a Jackett report and is not on that page.",
  ],
  userClasses: [
    { name: "Validating", requirements: "Email address not confirmed yet", outsideLadder: "below" },
    { name: "Guest", requirements: "Administrative state", outsideLadder: "below" },
    { name: "Disabled", requirements: "Administrative state", outsideLadder: "below" },
    { name: "Banned", requirements: "Exiled from the realm", outsideLadder: "below" },
    { name: "Pruned", requirements: "The Forgotten: removed for inactivity", outsideLadder: "below" },
    {
      name: "Leech",
      requirements: "Demotion class, no download slots. The Groups page lists a 0.60 ratio for it",
    },
    { name: "User", requirements: "No class requirement on the Groups page. Unlimited download slots" },
    {
      name: "Wanderer",
      requirements: "Ratio ≥ 0.4, min upload ≥ 1TiB, account age ≥ 1 month",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-wanderer-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "dv-wanderer-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "At least 1 TiB uploaded" },
          { kind: "numeric", id: "dv-wanderer-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
        ],
      },
    },
    {
      name: "Survivor",
      requirements: "Ratio ≥ 0.4, min upload ≥ 5TiB, account age ≥ 2 months, at least 5 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-survivor-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 60, scope: "account", label: "At least 2 months registered" },
          { kind: "numeric", id: "dv-survivor-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "At least 5 TiB uploaded" },
          { kind: "numeric", id: "dv-survivor-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-survivor-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
        ],
      },
    },
    {
      name: "Night Stalker",
      requirements: "Ratio ≥ 0.4, min upload ≥ 20TiB, account age ≥ 3 months, at least 20 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-night-stalker-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "dv-night-stalker-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 20 * TiB, scope: "account", label: "At least 20 TiB uploaded" },
          { kind: "numeric", id: "dv-night-stalker-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-night-stalker-uploads", metric: "uploads", comparison: "gte", requiredValue: 20, scope: "account", label: "At least 20 uploads" },
        ],
      },
    },
    {
      name: "Grave Keeper",
      requirements: "Ratio ≥ 0.4, min upload ≥ 50TiB, account age ≥ 6 months, at least 50 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-grave-keeper-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 180, scope: "account", label: "At least 6 months registered" },
          { kind: "numeric", id: "dv-grave-keeper-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "At least 50 TiB uploaded" },
          { kind: "numeric", id: "dv-grave-keeper-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-grave-keeper-uploads", metric: "uploads", comparison: "gte", requiredValue: 50, scope: "account", label: "At least 50 uploads" },
        ],
      },
    },
    {
      name: "Dreadborn",
      requirements: "Ratio ≥ 0.4, min upload ≥ 100TiB, account age ≥ 1 year, at least 100 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-dreadborn-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 365, scope: "account", label: "At least 1 year registered" },
          { kind: "numeric", id: "dv-dreadborn-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 100 * TiB, scope: "account", label: "At least 100 TiB uploaded" },
          { kind: "numeric", id: "dv-dreadborn-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-dreadborn-uploads", metric: "uploads", comparison: "gte", requiredValue: 100, scope: "account", label: "At least 100 uploads" },
        ],
      },
    },
    {
      name: "Shadow Walker",
      requirements:
        "Ratio ≥ 0.4, min seedsize ≥ 5TiB, min avg. seedtime ≥ 1 month, account age ≥ 1 month, at least 5 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-shadow-walker-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 30, scope: "account", label: "At least 1 month registered" },
          { kind: "numeric", id: "dv-shadow-walker-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-shadow-walker-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "At least 5 uploads" },
          { kind: "numeric", metric: "seedSizeBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seed size ≥ 5 TiB" },
          { kind: "numeric", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 30 * DAY, scope: "account", label: "Average seed time ≥ 1 month" },
        ],
      },
    },
    {
      name: "Bloodbound",
      requirements:
        "Ratio ≥ 0.4, min seedsize ≥ 10TiB, min avg. seedtime ≥ 2 months, account age ≥ 3 months, at least 10 uploads",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "dv-bloodbound-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 90, scope: "account", label: "At least 3 months registered" },
          { kind: "numeric", id: "dv-bloodbound-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.4, scope: "account", label: "Ratio at least 0.4" },
          { kind: "numeric", id: "dv-bloodbound-uploads", metric: "uploads", comparison: "gte", requiredValue: 10, scope: "account", label: "At least 10 uploads" },
          { kind: "numeric", metric: "seedSizeBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Seed size ≥ 10 TiB" },
          { kind: "numeric", metric: "averageSeedTimeSeconds", comparison: "gte", requiredValue: 60 * DAY, scope: "account", label: "Average seed time ≥ 2 months" },
        ],
      },
    },
    {
      name: "Plague Doctor",
      requirements: "An ancient presence whose experience commands respect",
      outsideLadder: "above",
    },
    { name: "DVL", requirements: "Internal group", outsideLadder: "above" },
    {
      name: "Harbinger",
      requirements: "A feared and respected presence among the realm's greatest",
      outsideLadder: "above",
    },
    {
      name: "Elite Harbinger",
      requirements: "A legendary veteran who has stood beyond the passage of time",
      outsideLadder: "above",
    },
    { name: "Crypt Patron", requirements: "Supporter class: the first offering", outsideLadder: "above" },
    {
      name: "Vault Sovereign",
      requirements:
        "A supporter of DreadVault who has chosen to fuel the darkness. VIP status grants exclusive benefits for the selected duration",
      outsideLadder: "above",
    },
    {
      name: "The Eternal",
      requirements:
        "A timeless supporter of DreadVault. The Eternal has earned a permanent place within the darkness",
      outsideLadder: "above",
    },
    {
      name: "The Dread Ascendant",
      requirements:
        "A supreme patron of DreadVault. The Dread Ascendant has risen beyond ordinary supporters and stands among the highest ranks of the darkness",
      outsideLadder: "above",
    },
    { name: "Grim Reaper", requirements: "VIP supporter class", outsideLadder: "above" },
    { name: "Lorekeeper", requirements: "Granted or staff class", outsideLadder: "above" },
    { name: "Vault Warden", requirements: "Granted or staff class", outsideLadder: "above" },
    { name: "Bot", requirements: "System account", outsideLadder: "above" },
  ],
  releaseGroups: [],
  bannedGroups: ["YTS", "YIFY", "RARBG", "VXT", "BONE", "NeoNoir", "PSA", "EVO"],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  // Rules page supplied by a member on 2026-12-10.
  rules: {
    requiredAccountRatio: 0.7,
    requiredTorrentRatio: 0,
    minimumRatio: 0.7,
    seedTimeHours: 120,
    loginIntervalDays: 0,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## General rules",
      "",
      "- Staff decisions are final. Questions for clarification are welcome; repeated arguments or refusal to comply may affect your account.",
      "- Access is a privilege, not a right, and may be revoked for any reason.",
      "- One account per person per lifetime.",
      "- New members must generate activity (upload, download or cross-seed) within the first 90 days or the account may be disabled.",
      "- Be polite and respectful. No harassment, threats, slurs, hate speech or personal attacks.",
      "- Do not discuss or advertise other private trackers anywhere on DreadVault.",
      "- Do not post links to cracks, illegal software, malicious software or other harmful content.",
      "- You may seed from multiple locations or seedboxes, but downloading your own torrents or manipulating your own traffic is prohibited.",
      "- Keep personal information private. Do not post addresses, emails, IP addresses, passwords or other private information.",
      "- Do not share or discuss private invite forums outside their designated areas.",
      "- Advertising is prohibited across the site, including forum signatures.",
      "- Requests for donations, fundraising or crowdfunding need prior staff approval.",
      "- Do not attempt to exploit bugs or site errors. Report them to staff.",
      "- Do not create multiple accounts to bypass bans, HnRs, ratio requirements or other restrictions.",
      "",
      "## Seeding and leeching",
      "",
      "- A ratio below 0.70 disables download privileges until the required ratio is restored.",
      "- All downloaded torrents require at least 5 days (120 hours) of seed time, regardless of ratio.",
      "- Seed time starts only after the torrent reaches 100% completion; partial downloads do not count until the torrent is complete.",
      "- A 15% download buffer exists before HnR tracking begins.",
      "- Freeleech torrents are not exempt from seeding requirements.",
      "- Disconnecting for more than 3 days without completing the required seed time may trigger a pre-warning PM; more than 5 days may trigger an HnR warning.",
      "- Do not manipulate ratio, upload, download or seed-time statistics.",
      "",
      "## Hit and run warnings",
      "",
      "- HnR warnings stay active for 30 days, or clear once the warned torrent has been seeded for 5 days.",
      "- Expired warnings remain as permanent marks on the account.",
      "- 3 active HnR warnings disable download privileges until the obligations are completed.",
      "- Repeated or excessive HnRs may result in an account ban; bypassing HnR restrictions with another account can be a permanent ban.",
      "",
      "## Requests",
      "",
      "- Check DreadVault before requesting; only one title per request, with separate requests for separate seasons.",
      "- Include a TMDB, TVDB or IMDb link whenever available.",
      "- Requests need approval or denial within 14 days or they may be auto-approved.",
      "- Claimed requests must be fulfilled within 7 days unless staff grants an extension.",
      "",
      "## Uploading",
      "",
      "- Do not rename or modify original release files or folders. Banned groups are listed in the registry.",
      "- Uploaded torrents must be seeded for at least 5 days or until there are at least 3 active seeders.",
      "- No RAR/ZIP archives, movie boxsets or pre-release content. Completed-series TV collections are allowed; ongoing series go up separately.",
      "- Include MediaInfo and at least 3 full-resolution PNG screenshots for Movie, TV and Anime uploads.",
      "- Use the site naming format: Name Year Resolution Source Audio Video-Tag. Remove references to other trackers or websites.",
      "- Pornographic content is not allowed. Foreign-language releases are allowed; subtitles are optional and should be muxed into the video.",
      "- No extraneous files such as NFOs, samples, screenshots or duplicate subtitles inside Movie/TV torrents, except where the original release requires them.",
      "- Do not upload duplicates without a meaningful difference in quality, source, encode or language, and do not upload corrupted, incomplete, fake or misleading releases.",
      "",
      "## Chat",
      "",
      "- English only. Keep chat friendly and respectful.",
      "- No torrent requests, tracker invites, other private tracker links, spam or tracker quality disputes in chat.",
      "- Use the Requests section for requests and the report function for reports.",
      "",
      "## Forum",
      "",
      "- Read the RULES and FAQ before posting. Be respectful and post in the correct section.",
      "- No torrent requests in the forums, no spam, no unnecessary bumping or double posting.",
      "- Use descriptive thread titles, hide spoilers behind a clear warning, and keep private tracker invites out of the forums.",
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
