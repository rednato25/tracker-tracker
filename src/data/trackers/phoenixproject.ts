// src/data/trackers/phoenixproject.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

const GiB = 1024 ** 3
const TiB = 1024 ** 4

export const phoenixproject: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "phoenixproject",
  name: "Phoenix Project",
  abbreviation: "PP",
  url: "https://phoenixproject.app",
  description:
    "macOS-focused private tracker specializing in Mac applications, games, iOS content, audio tools, graphics software, tutorials, and ebooks. Gazelle-based with a bonus point system and an active community of around 1.6K users.",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "gazelle",
  gazelleEnrich: true,
  apiPath: "/ajax.php",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "macOS Software",
  contentCategories: ["Apps", "Games", "Tutorials", "Books", "Audiobooks"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#f35c30",
  logo: "/tracker-logos/phoenix_logo.png",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  // The class list was already in the registry; this structures it without a
  // fresh site read. Each rung has an uploader route and a seeder route.
  rankProgression: "automatic",
  rankRequirementsSource: {
    url: null,
    title: "Phoenix Project class list already in the registry",
    accessedAt: null,
    sourceLastModified: null,
    verification: "unresolved",
    note:
      "Structured from the registry's existing class text; the site page was not re-read for this change. One week is read as 7 days.",
  },
  rankUnresolved: [
    "The class list was not re-read from the site; thresholds come from the registry text.",
    "Staff-assigned classes are outside the earned ladder.",
  ],
  userClasses: [
    {
      name: "User",
      requirements: "Default class for all new members",
    },
    {
      name: "Member",
      requirements: "10 GiB up, 0.7 ratio, 1 week",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-member-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * GiB, scope: "account", label: "At least 10 GiB uploaded" },
          { kind: "numeric", id: "pp-member-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 0.7, scope: "account", label: "Ratio at least 0.7" },
          { kind: "numeric", id: "pp-member-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 7, scope: "account", label: "At least 1 week registered" },
        ],
      },
      perks: [
        { type: "custom", label: "Advanced Search, requests, buy invites, collector" },
        { type: "custom", label: "Basic torrent editing" },
      ],
    },
    {
      name: "Power User",
      requirements:
        "Uploader: 50 GiB up, 1.05 ratio, 2 weeks, 5 uploads — OR Seeder: 1 TiB up, 1.05 ratio, 3 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-power-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-power-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * GiB, scope: "account", label: "Uploader route: 50 GiB uploaded" },
                  { kind: "numeric", id: "pp-power-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 14, scope: "account", label: "Uploader route: 2 weeks registered" },
                  { kind: "numeric", id: "pp-power-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 5, scope: "account", label: "Uploader route: 5 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-power-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 1 * TiB, scope: "account", label: "Seeder route: 1 TiB uploaded" },
                  { kind: "numeric", id: "pp-power-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 21, scope: "account", label: "Seeder route: 3 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
      perks: [
        { type: "custom", label: "Torrent notifications, collage creation, PU forums" },
        { type: "hnr-immune", label: "Immune to inactivity pruning" },
      ],
    },
    {
      name: "Elite",
      requirements:
        "Uploader: 250 GiB up, 1.05 ratio, 4 weeks, 25 uploads — OR Seeder: 5 TiB up, 1.05 ratio, 6 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-elite-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-elite-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 250 * GiB, scope: "account", label: "Uploader route: 250 GiB uploaded" },
                  { kind: "numeric", id: "pp-elite-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 28, scope: "account", label: "Uploader route: 4 weeks registered" },
                  { kind: "numeric", id: "pp-elite-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 25, scope: "account", label: "Uploader route: 25 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-elite-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Seeder route: 5 TiB uploaded" },
                  { kind: "numeric", id: "pp-elite-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 42, scope: "account", label: "Seeder route: 6 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
      perks: [{ type: "custom", label: "Elite forums, view user stat graphs, rename collages" }],
    },
    {
      name: "Torrent Master",
      requirements:
        "Uploader: 500 GiB up, 1.05 ratio, 6 weeks, 125 uploads — OR Seeder: 25 TiB up, 1.05 ratio, 9 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-master-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 500 * GiB, scope: "account", label: "Uploader route: 500 GiB uploaded" },
                  { kind: "numeric", id: "pp-master-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 42, scope: "account", label: "Uploader route: 6 weeks registered" },
                  { kind: "numeric", id: "pp-master-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 125, scope: "account", label: "Uploader route: 125 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-master-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "Seeder route: 25 TiB uploaded" },
                  { kind: "numeric", id: "pp-master-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 63, scope: "account", label: "Seeder route: 9 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
      perks: [{ type: "custom", label: "TM forums, custom title" }],
    },
    {
      name: "Power Torrent Master",
      requirements:
        "Uploader: 5 TiB up, 1.05 ratio, 8 weeks, 250 uploads — OR Seeder: 50 TiB up, 1.05 ratio, 12 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-power-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-power-master-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 5 * TiB, scope: "account", label: "Uploader route: 5 TiB uploaded" },
                  { kind: "numeric", id: "pp-power-master-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 56, scope: "account", label: "Uploader route: 8 weeks registered" },
                  { kind: "numeric", id: "pp-power-master-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 250, scope: "account", label: "Uploader route: 250 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-power-master-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 50 * TiB, scope: "account", label: "Seeder route: 50 TiB uploaded" },
                  { kind: "numeric", id: "pp-power-master-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 84, scope: "account", label: "Seeder route: 12 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
    },
    {
      name: "Elite Torrent Master",
      requirements:
        "Uploader: 10 TiB up, 1.05 ratio, 10 weeks, 500 uploads — OR Seeder: 125 TiB up, 1.05 ratio, 15 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-elite-master-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-elite-master-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 10 * TiB, scope: "account", label: "Uploader route: 10 TiB uploaded" },
                  { kind: "numeric", id: "pp-elite-master-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 70, scope: "account", label: "Uploader route: 10 weeks registered" },
                  { kind: "numeric", id: "pp-elite-master-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 500, scope: "account", label: "Uploader route: 500 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-elite-master-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 125 * TiB, scope: "account", label: "Seeder route: 125 TiB uploaded" },
                  { kind: "numeric", id: "pp-elite-master-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 105, scope: "account", label: "Seeder route: 15 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
      perks: [
        { type: "custom", label: "ETM forums" },
        { type: "invite", label: "Unlimited invites" },
      ],
    },
    {
      name: "Ultimate Torrent Master",
      requirements:
        "Uploader: 25 TiB up, 1.05 ratio, 14 weeks, 1000 uploads — OR Seeder: 250 TiB up, 1.05 ratio, 20 weeks",
      structured: {
        mode: "all",
        conditions: [
          { kind: "numeric", id: "pp-ultimate-ratio", metric: "accountRatio", comparison: "gte", requiredValue: 1.05, scope: "account", label: "Ratio at least 1.05" },
          {
            mode: "any",
            conditions: [
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-ultimate-uploader-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 25 * TiB, scope: "account", label: "Uploader route: 25 TiB uploaded" },
                  { kind: "numeric", id: "pp-ultimate-uploader-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 98, scope: "account", label: "Uploader route: 14 weeks registered" },
                  { kind: "numeric", id: "pp-ultimate-uploader-uploads", metric: "uploads", comparison: "gte", requiredValue: 1000, scope: "account", label: "Uploader route: 1000 uploads" },
                ],
              },
              {
                mode: "all",
                conditions: [
                  { kind: "numeric", id: "pp-ultimate-seeder-upload", metric: "uploadedBytes", comparison: "gte", requiredValue: 250 * TiB, scope: "account", label: "Seeder route: 250 TiB uploaded" },
                  { kind: "numeric", id: "pp-ultimate-seeder-age", metric: "accountAgeDays", comparison: "gte", requiredValue: 140, scope: "account", label: "Seeder route: 20 weeks registered" },
                ],
              },
            ],
          },
        ],
      },
      perks: [{ type: "custom", label: "Search past page 20" }],
    },
    // Special classes. staff-assigned
    {
      name: "Interviewer",
      requirements: "Staff — selected to conduct interviews and invite new members",
      outsideLadder: "above",
    },
    {
      name: "VIP",
      requirements: "Staff — extraordinary contributions to the site",
      outsideLadder: "above",
    },
    {
      name: "Legend",
      requirements: "Staff — extraordinary contributions to the site",
      outsideLadder: "above",
    },
    { name: "Alpha Team", requirements: "Staff — special team", outsideLadder: "above" },
    { name: "Bravo Team", requirements: "Staff — special team", outsideLadder: "above" },
    { name: "Charlie Team", requirements: "Staff — QA team", outsideLadder: "above" },
    { name: "Designer", requirements: "Staff — design team", outsideLadder: "above" },
    {
      name: "First-Line Support",
      requirements: "Staff — day-to-day site tasks and user support",
      outsideLadder: "above",
    },
    { name: "Concierge", requirements: "Staff — special team", outsideLadder: "above" },
    // Staff
    {
      name: "Torrent Moderator",
      requirements: "Staff — moderates torrents",
      outsideLadder: "above",
    },
    {
      name: "Developer",
      requirements: "Staff — designs and writes site code",
      outsideLadder: "above",
    },
    {
      name: "Forum Moderator",
      requirements: "Staff — moderates forums and comments",
      outsideLadder: "above",
    },
    {
      name: "Moderator",
      requirements: "Staff — moderates torrents and general site content",
      outsideLadder: "above",
    },
    {
      name: "Administrator",
      requirements: "Staff — overall site maintenance, management, and security",
      outsideLadder: "above",
    },
    { name: "Sysop", requirements: "Staff — in charge of everything", outsideLadder: "above" },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    // Verified against rules.php?p=ratio, 2026-08-27: Phoenix has no per-torrent
    // requirement and no hit-and-run system. Its whole system is an account-level
    // sliding required ratio (0.00 to 0.60 by download bracket, lowered by seeding
    // more, enforced by a two-week ratio watch). Never set satisfactionMode here;
    // an empty Unsatisfied table is correct for this tracker. The 0.6 below is the
    // 100+ GB bracket cap, and the live Gazelle requiredRatio supersedes it.
    minimumRatio: 0.6,
    seedTimeHours: 0,
    loginIntervalDays: 0,
    fullRulesMarkdown: [
      "## Ratio System",
      "",
      "Phoenix Project uses a **dynamic required ratio** based on amount downloaded and seeding percentage.",
      "",
      "| Amount Downloaded | Required Ratio (0% seeded) | Required Ratio (100% seeded) |",
      "|---|---|---|",
      "| 0-5 GB | 0.00 | 0.00 |",
      "| 5-10 GB | 0.15 | 0.00 |",
      "| 10-20 GB | 0.20 | 0.00 |",
      "| 20-30 GB | 0.30 | 0.05 |",
      "| 30-40 GB | 0.40 | 0.10 |",
      "| 40-50 GB | 0.50 | 0.20 |",
      "| 50-60 GB | 0.60 | 0.30 |",
      "| 60-80 GB | 0.60 | 0.40 |",
      "| 80-100 GB | 0.60 | 0.50 |",
      "| 100+ GB | 0.60 | 0.60 |",
      "",
      "**Formula:** `required ratio = (max ratio) x (1 - (seeding / snatched))`",
      "- Seeding count is averaged over 72 hours within the last week",
      "- Capped at 100% of snatched amount",
      "- First 5 GB downloaded is exempt from ratio requirements",
      "",
      "## Ratio Watch",
      "",
      "- If ratio falls below required ratio → 2-week ratio watch period",
      "- Downloading 10 GB while on ratio watch → leeching privileges auto-disabled",
      "- Failure to leave ratio watch within 2 weeks → leeching privileges revoked (account stays enabled)",
      "- System is fully automated — staff cannot intervene",
      "",
      "## Golden Rules",
      "",
      "- One account per person, per lifetime",
      "- No trading, selling, or giving away accounts or invites",
      "- No account sharing — personal use only",
      "- Must log in every 120 days — Power User+ and Donors are immune to inactivity pruning",
      "- Seeding does not count as activity — must sign in and browse",
      "- You are responsible for your invitees — bad invitees jeopardize your account",
      "- Only invite people you know and trust; no public invite offers",
      "- Requesting invites (even by PM) is prohibited unless offered in Invites Forum (Elite+)",
      "",
      "## Cheating & Client Rules",
      "",
      "- No ratio manipulation or reporting incorrect data to tracker",
      "- Only approved clients from the Client Whitelist",
      "- No modified clients without staff approval",
      "- No modifying .torrent files or sharing passkeys",
      "",
      "## Browsing & Access",
      "",
      "- No free VPN/proxy services — must be paid (NordVPN, seedbox VPN, self-hosted, etc.)",
      "- Tor browsing not allowed",
      "- API rate limit: 5 requests per 10-second window",
      "- Automated access must use the API — no HTML scraping",
      "- Freeleech autosnatching only via autodl-irssi and autobrr",
      "",
      "## Community",
      "",
      "- No blackmail, threats, or exposing private information",
      "- No scams or phishing",
      "- Respect staff decisions — disagreements handled privately",
      "- No backseat moderating — submit reports instead",
      "- No requesting special events (freeleech, neutral leech, picks)",
      "- No harvesting user-identifying information",
      "- No commercializing Phoenix Project services or user content",
      "",
      "## Security",
      "",
      "- Do not seek or exploit live bugs — report per Responsible Disclosure Policy",
      "- Do not publish exploits",
      "",
      "## Bonus Points",
      "",
      "- 100 points per torrent upload (deducted if torrent deleted)",
      "- Seeding: points scale with torrent size, seedtime, and being sole seeder",
      "- 20 points per forum post (min 40 chars, excluded: Games/Contests/Bugs/Help/Suggestions)",
      "- 500 points per review, 1000 if featured by staff",
      "- Spend in Bonus Store on freeleech tokens, custom titles, and other perks",
      "",
      "## Upload Rules",
      "",
      "**Allowed content:** macOS/iOS apps & games, graphics (stock photos/videos, clipart, 3D models, icons, fonts, web templates, plugins, effects), audio (iTunes LPs, samples, loops, plugins, effects), tutorials (eLearning videos), other (ebooks, audiobooks, magazines).",
      "",
      "**Banned content:** TV shows, movies, documentaries, pornography, 0-day packs, pre-release/alpha/beta, user compilations, DRM-restricted files, charity/limited bundles (must end first), anything requiring SIP disablement, freely available/freeware/open-source software (unless class permits + set to Neutral Leech).",
      "",
      "**Packaging:**",
      "- Only .dmg or .zip archives (no .rar, .7z, split archives)",
      "- No double-compression (.dmg inside .zip, etc.)",
      "- No password-protected archives",
      "- No advertising, personal credits, or external links in torrent contents/descriptions",
      "- Must seed until ≥1.1 distributed copies",
      "",
      "**macOS Apps:**",
      "- Keygen/SN/Patch must be in separate folder from app",
      "- Standalone crack/keygen collections not allowed",
      "- Never post serial numbers in torrent descriptions or comments",
      "- Hacking/cracking tools prohibited",
      "- Lower versions allowed if under 3 years old (otherwise must be Neutral Leech)",
      "- Trumping: serial → patch → keygen (superior method replaces inferior)",
      "- Pre-K'ed versions can coexist with SN/KG versions",
      "",
      "**iOS Apps:**",
      "- Must remain in original .ipa format, unarchived",
      "- Only paid/premium/pro feature apps — no free apps or ad-removal-only mods",
      "- Must state what premium features are unlocked",
      "",
      "**Graphics:**",
      "- Must be organized in folders, NOT compressed — members should pick individual files",
      "- Font files same rule — folders, not archives",
      "- Only official releases, packs, and collections",
      "",
      "**Audio:**",
      "- Music: only iTunes LP format (original AAC/256kbps .m4a, personal info removed)",
      "- Samples/loops: organized in developer folders, no personal compilations",
      "- No transcodes or re-encodes",
      "",
      "**Tutorials:**",
      "- Only eLearning video tutorials on allowed topics (Apple, computers/IT, design/programming, art/photography/video/audio)",
      "- Windows tutorials not allowed",
      "- Video files not compressed into .zip — use folder structure",
      "- Preferred formats: .mp4/.m4v/.mov; banned: .wmv/.asf/.rm",
      "",
      "**Ebooks:**",
      "- Only published ebooks on allowed topics — no freely available content",
      "- Formats: EPUB, AZW3, MOBI, PDF (DJVU/CHM/LIT/RTF/TXT need staff approval)",
      "- Uploaded individually, not archived",
      "- Must state if RETAIL, format-converted, or edited",
      "- Dictionaries not allowed",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: false,
  supportsTransitPapers: true,
  profileUrlPattern: "/user.php?id={id}",

  // ── Stats (omit this block entirely if no real data is available) ───
  stats: {
    userCount: 5000,
    activeUsers: 1662,
    torrentCount: 31509,
    statsUpdatedAt: "2026-03-12",
  },
}
