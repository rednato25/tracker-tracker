# Adding a Tracker to the Registry

Adding a new tracker on an **existing platform** requires one file and two lines in the barrel export. No adapter code needed.

If your tracker runs on a new platform, read [Tracker API Responses](tracker-responses.md) first, because you'll need to write an adapter before adding the registry entry.

---

## Before you open a pull request

Branch from `main` and open your pull request against `main`. Keep one task per pull request; the tracker registry tests run on every pull request.

If the tracker's response differs from the example for its platform, include a redacted sample as [Sharing a Response Sample](tracker-responses.md#sharing-a-response-sample) describes.

---

## Standardization Philosophy

Every tracker file follows the same field order and completeness rules. This makes diffs clean and reviews fast.

**Every field must be present, even if empty.** Use `""` for empty strings, `[]` for empty arrays, and `false` for booleans. Never omit fields or use `undefined`. If it's there, you've decided on it.

```typescript
abbreviation: "" // not: abbreviation: undefined
logo: "" // not: logo: undefined
trackerHubSlug: "" // not: trackerHubSlug: undefined
bannedGroups: [] // not: bannedGroups: undefined
warning: false // not: warning: undefined
```

**Four exceptions:**

1. Omit the `stats` block entirely when you don't have real data. Don't include it with `undefined` values.
2. `rules.fulfillmentPeriodHours`, `rules.hnrBanLimit`, and `rules.fullRulesMarkdown` are truly optional, so omit them when unknown.
3. Platform-specific fields (`gazelleAuthStyle`, `gazelleEnrich`, `unit3dAuthStyle`) only belong in tracker files for their own platform. Don't add them to other trackers.
4. `bonusName` is optional. Set it only when the tracker calls its bonus points something other than seedbonus.

---

## 1. Copy the Template

Copy `src/data/trackers/_template.ts` to a new file matching your tracker's slug (lowercase, hyphens only):

```bash
cp src/data/trackers/_template.ts src/data/trackers/mytracker.ts
```

Full template:

```typescript
// src/data/trackers/_template.ts
//
// Copy this file to add a new tracker to the registry.
//
// 1. Duplicate this file and rename it to your tracker's slug (mytracker.ts)
// 2. Fill in all fields below. Every field must be present (use "" / [] / false
//    rather than omitting). See inline comments for guidance.
// 3. Export from src/data/trackers/index.ts (add to the barrel + ALL_TRACKERS array)
// 4. Run `pnpm test` to validate your entry
//
// Set draft: true while the entry is incomplete. Draft trackers skip strict
// validation in CI, so you can submit a PR with partial data.
//
// Allowed content categories:
//   Movies, TV, Music, Games, Apps, Sports, Books, Audiobooks, Comics,
//   Manga, Anime, XXX, Documentaries, Education, Tutorials, Fanres,
//
// Validator checks:
//   - slug: lowercase letters and hyphens only
//   - platform: "unit3d" | "gazelle" | "ggn" | "nebulance" | "mam" | "avistaz" | "digitalcore" | "filelist" | "btn" | "iptorrents" | "torrentleech" | "hawke" | "retrotoon" | "tr4ker" | "c411" | "mteam" | "portugas" | "carpt" | "v3x" | "apime" | "animebytes" | "luminance" | "czteam" | "teamhd" | "fileiplay" | "hdspace" | "torrenttrader" | "milkie" | "custom"
//   - apiPath must match platform default:
//       unit3d   → "/api/user"
//       gazelle  → "/ajax.php"
//       ggn      → "/api.php"
//       avistaz  → "/profile"
//       (the full per-platform table is under apiPath in the Field Reference)
//   - url: the https origin only, no path, port or trailing slash
//   - contentCategories: values must come from the allowed list above
//   - language: required
//   - rules: required (minimumRatio, seedTimeHours, loginIntervalDays as numbers)
//   - rules.satisfactionMode: optional, "any" or "all". Only from the site's own wording
//   - defunct: true requires defunctDate and defunctMessage
//   - defunctDate: "YYYY-MM-DD" (same shape as a tracker's joinedAt)
//   - defunctLink: https only, if present

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const mytracker: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "mytracker", // lowercase, hyphens only ("my-tracker")
  name: "My Tracker", // display name
  abbreviation: "", // short code ("ATH", "RED"). "" if none
  url: "https://example.com", // https origin only
  description: "TODO", // 1-2 sentence overview

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d", // "unit3d" | "gazelle" | "ggn" | "nebulance" | "mam" | "avistaz" | "digitalcore" | "filelist" | "btn" | "iptorrents" | "torrentleech" | "hawke" | "retrotoon" | "tr4ker" | "c411" | "mteam" | "portugas" | "carpt" | "v3x" | "apime" | "animebytes" | "luminance" | "czteam" | "teamhd" | "fileiplay" | "hdspace" | "torrenttrader" | "milkie" | "custom"
  // Platform-specific fields (uncomment for your platform):
  //   gazelleAuthStyle: "token",   // gazelle only. "token" | "raw"
  //   gazelleEnrich: true,         // gazelle only. Enables enrichment call
  //   unit3dAuthStyle: "bearer",   // unit3d only. "bearer" | "query"
  //   apimeAuthStyle: "raw",       // apime only. "raw" | "bearer"
  //   apimeClassMap: {},           // apime only. Numeric class id -> site class name
  apiPath: "/api/user", // unit3d: "/api/user" | gazelle: "/ajax.php" | ggn: "/api.php"

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "", // what the tracker is known for ("HD Movies", "Anime")
  contentCategories: [], // see allowed list in header
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#000000", // hex accent color for the tracker's detail page
  logo: "", // "/tracker-logos/mytracker_logo.svg". File must exist in public/ or "" if none
  // bonusName: "TL Points", // optional. The tracker's own name for bonus points. Omit if it says seedbonus

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "", // slug on trackerhub.xyz, if listed. "" if none
  statusPageUrl: "", // external status page URL. "" if none
  // announceHosts: ["flacsfor.me"], // optional. Domains torrents announce on, checked in your client. Omit if unchecked. Registrable domains only, never a URL or subdomain

  // ── Community ───────────────────────────────────────────────────────
  // Lowest to highest. Flag staff/donor classes outsideLadder: "above" and
  // demotion/administrative states "below"; unset means earned by stats.
  userClasses: [], // [{ name: "Power User", requirements: "Upload ≥ 100 GiB" }, { name: "Uploader", requirements: "Staff", outsideLadder: "above" }]
  releaseGroups: [], // [{ name: "GrpName", description: "Encodes" }] or ["GrpName"]
  bannedGroups: [], // ["GroupName"]. Groups explicitly banned by the tracker
  notableMembers: [], // ["handle"]. Notable community figures

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0, // 0 = no minimum
    seedTimeHours: 0, // 0 = no minimum
    loginIntervalDays: 0, // 0 = no login interval policy
    // satisfactionMode: "any",         // optional. "any" = meeting seedTimeHours OR
    //                                  // minimumRatio clears a torrent, "all" = both.
    //                                  // Set it only from the tracker's own wording.
    //                                  // Omitted, seed time alone decides and
    //                                  // minimumRatio stays account-level.
    // fulfillmentPeriodHours: 72,      // optional. Hours to complete H&R seeding
    // hnrBanLimit: 3,                  // optional. Number of H&Rs before ban
    // fullRulesMarkdown: [],             // optional. Detailed rules as markdown string[]
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false, // true if the tracker has a known issue or is at risk
  warningNote: "", // short description of the warning. "" if none
  // Defunct = permanently shut down, not merely offline or unreachable. Setting
  // this shows a banner prompting the user to archive their tracker. Omit all
  // four fields for a live tracker; setting defunct: true requires the date and
  // the message. A defunct tracker's API is gone, so this can only be recorded
  // by hand here. It can never come from the adapter.
  // defunct: true,
  // defunctMessage: "",   // one short factual line, "Example has shut down."
  // defunctDate: "",      // "YYYY-MM-DD". The shutdown date, "2026-05-11"
  // defunctLink: "",      // https:// announcement (forum post, reddit thread). Omit if none

  // ── Flags ───────────────────────────────────────────────────────────
  draft: true, // remove (or set false) once all required fields are filled in
  supportsTransitPapers: false, // true if the tracker supports transit papers export
  profileUrlPattern: "", // "/user.php?id={id}". Required when supportsTransitPapers: true

  // ── Stats (omit this block entirely if no real data is available) ───
  // stats: {
  //   userCount: undefined,
  //   activeUsers: undefined,
  //   torrentCount: undefined,
  //   seedSize: undefined,    // "500 TiB"
  //   statsUpdatedAt: undefined, // ISO 8601 date string
  // },
}
```

---

## 2. Field Reference

Fields are documented in template order, grouped by section.

### Identity

#### `slug`

Type: `string`

The unique identifier for this tracker. Used in filenames, URLs, and database lookups. Lowercase with hyphens only.

```typescript
slug: "blutopia"
slug: "my-tracker"
```

#### `name`

Type: `string`

Human-readable display name. This is what users see in the UI.

```typescript
name: "Blutopia"
name: "My Tracker"
```

#### `abbreviation`

Type: `string`

A short code for the tracker, used in compact UI contexts. Use `""` if none.

```typescript
abbreviation: "ATH" // Aither
abbreviation: "RED" // REDacted
abbreviation: "" // no abbreviation
```

#### `url`

Type: `string`

The site's https origin, with a lowercase host and nothing after it. A path,
port, query or trailing slash fails CI, and the error names the origin it
expects.

Use the host the site answers on without a redirect. Tracker API requests
don't follow redirects, so a site that sends its bare domain to www keeps the
www (`https://www.myanonamouse.net`, not `https://myanonamouse.net`).

```typescript
url: "https://blutopia.cc"
```

The adapter appends `apiPath` to this URL to make API requests.

`apiPath` is always a relative path beginning with `/`, and this is enforced by
both the registry test and `scripts/validate-trackers.ts`. If a tracker serves
its API from a different host, that host belongs in its adapter as a module
constant, not in the registry; see `btn.ts`. An absolute URL in `apiPath`
would silently replace `url` wherever an adapter resolves the path against it.

#### `description`

Type: `string`

One or two sentences about what the tracker is: content focus, community reputation, anything someone might want to know before joining.

```typescript
description: "The largest general music tracker (also has some software). Has an interview to join, although the wait can be notoriously long."
```

---

### Platform & API

#### `platform`

Type: `"unit3d" | "gazelle" | "ggn" | "nebulance" | "mam" | "avistaz" | "digitalcore" | "filelist" | "btn" | "iptorrents" | "torrentleech" | "hawke" | "retrotoon" | "tr4ker" | "c411" | "mteam" | "portugas" | "carpt" | "v3x" | "apime" | "animebytes" | "luminance" | "czteam" | "teamhd" | "fileiplay" | "hdspace" | "torrenttrader" | "milkie" | "custom"`

Which adapter handles API requests. This tells the scheduler how to fetch stats. Pick the one that matches the tracker's software.

| Platform         | What it means                                               |
| ---------------- | ----------------------------------------------------------- |
| `"unit3d"`       | Runs UNIT3D                                                 |
| `"gazelle"`      | Runs Gazelle or a fork (such as Orpheus or Gazelle-Music)       |
| `"ggn"`          | GazelleGames only, has its own custom API                   |
| `"nebulance"`    | Uses Nebulance's API                                        |
| `"mam"`          | MyAnonaMouse, cookie-based auth via `mam_id`                |
| `"avistaz"`      | AvistaZ network, cookie auth + profile scraping             |
| `"digitalcore"`  | DigitalCore, custom JSON API, `uid`/`pass` session cookies  |
| `"btn"`          | BroadcasTheNet, JSON-RPC on a separate API host             |
| `"filelist"`     | FileList, cookie auth + profile scraping                    |
| `"iptorrents"`   | IPTorrents, cookie auth + profile scraping                  |
| `"torrentleech"` | TorrentLeech, username/password login + profile scraping    |
| `"hawke"`        | HawkeUno, API key against `/api/profile`                    |
| `"retrotoon"`    | RetroToon World, cookie auth + profile scraping             |
| `"tr4ker"`       | TR4KER, API key against `/api/me`                           |
| `"c411"`         | C411, Bearer API key against `/api/user/profile`            |
| `"mteam"`        | M-Team, API key against `/api/member/profile`                |
| `"portugas"`     | Portugas, cookie auth + profile scraping                    |
| `"carpt"`        | CarPT, NexusPHP cookie auth + profile scraping              |
| `"v3x"`          | V3X, cookie auth + JSON API                                 |
| `"apime"`        | RetroFlix and SpeedApp, API key against `/api/me`           |
| `"animebytes"`   | AnimeBytes, key and username against `/api/stats/personal`  |
| `"luminance"`    | Luminance, username/password login + profile scraping       |
| `"czteam"`       | CZTeam, cookie auth + profile scraping                      |
| `"teamhd"`       | TeamHD, cookie auth + profile scraping                      |
| `"fileiplay"`    | FileIplay, username/password login + profile scraping       |
| `"hdspace"`      | HD-Space, cookie auth + profile scraping                    |
| `"torrenttrader"`| TorrentTrader, cookie auth + profile scraping               |
| `"milkie"`       | Milkie, API key against `/api/v1/auth`                      |
| `"custom"`       | Placeholder, not implemented yet                            |

#### `gazelleAuthStyle`

Type: `"token" | "raw"`, Gazelle trackers only

Controls how the API token is sent in the request.

- `"token"` sends the token in an `Authorization: token TOKEN` header (used by REDacted, Orpheus)
- `"raw"` sends the token directly in the `Authorization` header without a prefix

Only include this field for Gazelle trackers. If you are unsure which style a Gazelle tracker uses, check `docs/kb/docs/contributing/tracker-responses-gazelle.md`.

#### `gazelleEnrich`

Type: `boolean`, Gazelle trackers only

When `true`, the adapter makes a second API call (`action=user&id=X`) after the initial `action=index` call to get seeding/leeching counts, warned status, joined date, avatar, ranks, and community stats. **Set this to `true` for all Gazelle trackers**, because without it seeding and leeching will show as 0.

```typescript
gazelleEnrich: true
```

Only include this field for Gazelle trackers.

#### `unit3dAuthStyle`

Type: `"bearer" | "query"`, UNIT3D trackers only

Controls how the API token is sent in the request.

- `"bearer"` sends the token in an `Authorization: Bearer TOKEN` header (required by UNIT3D v8+)
- `"query"` sends the token as a `?api_token=TOKEN` query parameter (legacy UNIT3D)

Omit this field to use the default query parameter method. Set to `"bearer"` if the tracker's UNIT3D instance has been updated to v8+ and returns 401 with query param auth.

```typescript
unit3dAuthStyle: "bearer" // Blutopia (UNIT3D v8+)
```

Only include this field for UNIT3D trackers.

#### `apimeAuthStyle`

Type: `"raw" | "bearer"`, APIME trackers only

Controls how the API key is sent in the request.

- `"raw"` sends the key directly in the `Authorization` header (the default)
- `"bearer"` sends `Authorization: Bearer TOKEN`

Only include this field for APIME trackers. RetroFlix and SpeedApp use `"bearer"`.

#### `apimeClassMap`

Type: `Record<string, string>`, APIME trackers only

Maps the numeric class id the API reports to the site's class name. Omit it when the tracker exposes no class.

#### `apiPath`

Type: `string`

The path appended to `url` for API requests. Must match the platform's actual endpoint.

| Platform    | Default |
| ----------- | ------- |
| `unit3d`    | `/api/user` |
| `gazelle`   | `/ajax.php` |
| `ggn`       | `/api.php` |
| `nebulance` | `/api.php` |
| `mam`       | `/jsonLoad.php` |
| `avistaz`   | `/profile` |
| `digitalcore` | `/api/v1/status` |
| `filelist`  | `/userdetails.php` |
| `btn`       | `/` |
| `iptorrents` | `/profile` |
| `torrentleech` | `/profile` |
| `hawke`     | `/api/profile` |
| `retrotoon` | `/userdetails.php` |
| `tr4ker`    | `/api/me` |
| `c411`      | `/api/user/profile` |
| `mteam`     | `/api/member/profile` |
| `portugas`  | `/` |
| `carpt`     | `/userdetails.php` |
| `v3x`       | `/auth/me` |
| `apime`     | `/api/me` |
| `animebytes` | `/api/stats/personal` |
| `luminance` | `/user.php` |
| `czteam`    | `/userdetails.php` |
| `teamhd`    | `/index.php` |
| `fileiplay` | `/profile` |
| `hdspace`   | `/index.php?page=usercp` |
| `torrenttrader` | `/account.php` |
| `milkie`    | `/api/v1/auth` |

Almost all trackers use the platform default. Only change it if you've verified the tracker deviates.

AvistaZ trackers scrape HTML using browser cookies. All five AvistaZ sites (AvistaZ, AnimeZ, PrivateHD, CinemaZ, ExoticaZ) use the same adapter.

---

### Content

#### `specialty`

Type: `string`

A short phrase describing what the tracker specializes in. Shown in the UI and used for filtering. Use `""` if none.

```typescript
specialty: "HD Movies"
specialty: "Music"
specialty: ""
```

#### `contentCategories`

Type: `string[]`

The categories of content hosted on the tracker. Must use values from the allowed list exactly as written (case-sensitive):

```md
Movies, TV, Music, Games, Apps, Sports, Books, Audiobooks, Comics,
Manga, Anime, XXX, Documentaries, Education, Tutorials, Fanres
```

```typescript
contentCategories: ["Movies", "TV"]
contentCategories: ["Music", "Apps"]
contentCategories: []
```

#### `language`

Type: `string`

Primary language of the tracker. Use `"English"` for English-language trackers.

---

### Visual

#### `color`

Type: `string`

A hex color code used to theme the tracker's detail page: chart colors, scrollbar, and stat card accents. Pick something that represents the tracker's visual identity.

```typescript
color: "#00d4ff" // Aither cyan
color: "#f44336" // REDacted red
color: "#7b1fa2" // GazelleGames purple
color: "#1a4fc2" // Nebulance blue
```

#### `logo`

Type: `string`

Path to the tracker's logo file in `public/`. Only set this if the file exists. Use `""` if none. SVG preferred, PNG acceptable.

```typescript
logo: "/tracker-logos/aither_logo.svg"
logo: "/tracker-logos/nebulance_logo.png"
logo: ""
```

#### `bonusName`

Type: `string`

Optional. The tracker's own name for its bonus points. It replaces "Seedbonus" and the "BON" unit on the tracker's bonus card and chart. Omit it if the tracker calls them seedbonus or BON.

```typescript
bonusName: "TL Points"
```

---

### External Links

#### `trackerHubSlug`

Type: `string`

The tracker's slug on [trackerhub.xyz](https://trackerhub.xyz), if the tracker is listed there. Used to link to its Trackerhub profile. Use `""` if not listed.

```typescript
trackerHubSlug: "aither"
trackerHubSlug: ""
```

#### `statusPageUrl`

Type: `string`

URL to an external status page. Use `""` if none.

```typescript
statusPageUrl: "https://status.aither.cc/status/aither"
statusPageUrl: ""
```

#### `announceHosts`

Type: `string[]`

Optional. The domains this tracker's torrents announce on. A torrent without a tracker tag is matched by its announce domain. The site's own domain always matches, but Redacted's site is redacted.sh and its torrents announce on flacsfor.me, so without this field those torrents stay unmatched.

If you're a member, open one of the tracker's torrents in your client and look at its tracker URL (in qBittorrent, the **Trackers** tab). List only its domain, even when that is the site's own. If you're not a member or haven't checked, leave the field out. Don't write an empty list, because a present field says someone checked.

Write each one as its registrable domain, `flacsfor.me` rather than `tracker.flacsfor.me`. Matching ignores subdomains, so the short form covers every announce host under it. An announce URL can carry your passkey in its path, its query string or a subdomain, so never paste the URL or a subdomain copied from it. The registry test and `scripts/validate-trackers.ts` reject both, and an empty list too. If you push a passkey by mistake, reset it on the tracker, because it stays in the PR's history after you remove it.

```typescript
announceHosts: ["flacsfor.me"]
```

---

### Status

#### `warning`

Type: `boolean`

Set to `true` if there is something users should know before adding this tracker (for example, known API instability). Use `false` when there is no known issue.

#### `warningNote`

Type: `string`

Short description of the warning. Use `""` if `warning` is `false`.

---

### Flags

#### `draft`

Type: `boolean`

When `true`, the tracker is excluded from `TRACKER_REGISTRY` and skips strict validation in CI. Use this while you are filling in fields. Set to `false` (or remove the field) once the entry is complete.

#### `supportsTransitPapers`

Type: `boolean`

Set to `true` if the tracker supports the transit papers export feature. Use `false` otherwise.

#### `profileUrlPattern`

Type: `string`

The URL pattern used to construct a user's profile link. Required when `supportsTransitPapers` is `true`. Use `""` if not applicable.

```typescript
profileUrlPattern: "/user.php?id={id}"
profileUrlPattern: ""
```

---

### Stats

**Omit the `stats` block entirely** when you don't have real data. Don't include it with `undefined` values, because the absence of the block signals that stats haven't been sourced yet.

When you have data, include only the fields you know:

```typescript
stats: {
  userCount: 12000,
  torrentCount: 450000,
  seedSize: "8.2 PiB",
  statsUpdatedAt: "2025-09-01",
}
```

Available fields:

```typescript
stats: {
  userCount?: number
  activeUsers?: number
  torrentCount?: number
  seedSize?: string       // such as "500 TiB"
  statsUpdatedAt?: string // ISO 8601 date string
}
```

---

## 3. Release Groups

The `releaseGroups` field accepts a mixed array, and entries can be either a plain string or a `ReleaseGroup` object:

```typescript
interface ReleaseGroup {
  name: string
  description?: string
}

releaseGroups: (string | ReleaseGroup)[]
```

Use the object form when you have something useful to say about what the group releases. Use a plain string when the name alone is sufficient (typically for banned groups, which belong in `bannedGroups` instead).

```typescript
// From aither.ts, objects with descriptions
releaseGroups: [
  { name: "ATELiER", description: "Main house group for high-quality 1080p encodes and remuxes" },
  { name: "Kitsune", description: "Primary for WEB-DL" },
  {
    name: "MainFrame",
    description: "Primary for 2160p encodes, secondary for 1080p encodes and remuxes",
  },
  { name: "ARTiCUN0" }, // object without description, name only
]
```

If the tracker has no notable internal groups, or you do not know them, use an empty array:

```typescript
releaseGroups: []
```

The `bannedGroups` field is a separate `string[]` for groups that are explicitly banned from the tracker:

```typescript
bannedGroups: ["EVO", "FGT", "YIFY", "YTS"]
```

---

## 4. Register in the Barrel File

Open `src/data/trackers/index.ts` and add in three places (alphabetized):

**Export block:**
```typescript
export * from "./mytracker"
```

**Import block:**
```typescript
import { mytracker } from "./mytracker"
```

**`ALL_TRACKERS` array:**
```typescript
export const ALL_TRACKERS: TrackerRegistryEntry[] = [
  // ...
  mytracker,
  // ...
]
```

The const name must match what you exported from your tracker file.

---

## 5. Verify It Works

### Type check

```bash
pnpm tsc
```

This catches missing required fields or type mismatches. Fix all errors before proceeding.

### Run the test suite

```bash
pnpm test:run
```

The test suite validates tracker registry entries: required fields, valid platform types, correct `apiPath` values per platform, valid content category names, and plain-string `bannedGroups` entries.

### Check it in the UI

1. Start the dev server: `pnpm dev`
2. Go to `/trackers/new`
3. Search for your tracker by name in the Add Tracker dialog
4. Add it with a valid API token
5. Click **Poll Now** on the tracker card
6. Confirm the tracker status changes and stats appear in the dashboard

If the tracker appears in search results and polls successfully, the registry entry is correct.

---

## 6. Adding a Whole New Platform

Everything above covers adding a tracker to a platform that already has an
adapter. If the tracker runs software Tracker Tracker doesn't support yet, a registry entry
alone is not enough. It will show up in the picker and then fail at poll time.

A new platform touches five places. Miss any one and the tracker is either
invisible or unusable:

| # | What | Where |
|---|------|-------|
| 1 | The adapter itself | `src/lib/tracker-platforms/adapters/<platform>.ts` implementing `TrackerAdapter` |
| 2 | Register it | `adapters` record in `src/lib/tracker-platforms/index.ts` |
| 3 | Declare the platform | `VALID_PLATFORM_TYPES` and `DEFAULT_API_PATHS` in `src/data/platform-types.ts` |
| 4 | Credential UI | a `CREDENTIAL_FORMS` row in `src/lib/credential-forms.ts` |
| 5 | Credential size cap | add the platform to `LARGE_TOKEN_PLATFORMS` in `src/lib/limits.ts` when its credential can exceed 500 characters |

Step 4 is the one tsc enforces: a platform with no `CREDENTIAL_FORMS` row fails
the build. Pick the `kind` that matches the credential. If your platform
authenticates with anything other than a single API key (session cookies, a
username/password pair, a JSON blob), add the platform to
`LARGE_TOKEN_PLATFORMS` in `src/lib/limits.ts`. Otherwise `TRACKER_TOKEN_MAX`
(500 characters) will reject a real cookie header at the API boundary before
the adapter ever runs. A listed platform gets the 5000-character cap in all
three routes at once.

The pull request also needs a redacted sample of the tracker's response, which becomes your
test fixture and the example on the platform's page. [Sharing a Response Sample](tracker-responses.md#sharing-a-response-sample)
covers what to scrub and how to capture it.

### Use the shared fetch helper

Route requests through `adapterFetch` (`src/lib/tracker-platforms/helpers/adapter-fetch.ts`)
rather than calling `fetch` directly. It supplies the shared timeout, honours
a user's configured proxy, and normalizes errors. It supports `POST` with a
body, so JSON-RPC style APIs work too.

`adapterFetch` parses the response as JSON. If your tracker has no API and you
have to scrape an authenticated page instead, use `fetchTrackerHtml`
(`src/lib/tracker-platforms/helpers/html-fetch.ts`). It returns the raw HTML and handles the
browser headers, the proxy, the timeout, and words its errors so the scheduler's sanitizer can
classify them. It takes the
parts that vary per tracker as options:

- `label` is the tracker name used in error messages
- `sessionExpiredMessage` is thrown when the server bounces you to login
- `userAgent` carries the user's copied browser UA, sent with browser navigation
  headers; omit it if the session came from your own login request rather than a
  browser, and the app's User-Agent goes out instead
- `followRedirects` should be set when a redirect can be routine rather than a
  session expiry, and give it the pattern that identifies the login page

A tracker with no API key at all needs a login. Send its form requests through
`loginRequest` (`src/lib/tracker-platforms/helpers/login-session.ts`), which
reads Set-Cookie and Location without following the redirect, on either
transport, and wrap the work in `withLoginSession`, which caches the session per
credential set and logs in again once when the work throws `SessionExpiredError`.

Only write your own fetch if none of these fits. If you do, you must still
honour `options.proxyAgent` yourself, or fail loudly when one is set. Silently
ignoring it sends a user's tracker traffic straight out of their real IP when
they configured a tunnel to prevent exactly that.

### Parse credential blobs with the shared helpers

Platforms that need more than one secret take a JSON blob in the `apiToken`
field. Use `parseCredentialJson` (`src/lib/tracker-platforms/helpers/cookie-credentials.ts`) to
read it. It validates that every field you name is a present, non-empty string
and produces the error wording users already see on the other adapters.

If one of those fields is a pasted `Cookie` header, run it through
`validateCookieHeader` as well. It strips a leading `Cookie:` prefix, and catches the
two mistakes that come up in practice: pasting a lone cookie *name* instead of the
header value, and a value the browser truncated mid-copy into a non-ASCII
ellipsis.

### Report unknown values as `null`, never `0`

If the platform's API doesn't return a field, set it to `null`. A hardcoded
`0` renders identically to a measured `0`, so the UI shows a confident wrong
number instead of "unknown". `seedingCount`, `leechingCount`, `seedbonus`,
`requiredRatio`, `warned`, `hitAndRuns` and `freeleechTokens` are all
nullable for this reason.

## 7. Common Mistakes

### Forgetting to add to the barrel file

The most common mistake. If you create `src/data/trackers/mytracker.ts` but skip editing `index.ts`, the tracker won't appear in the UI. Export and import it in `index.ts`, and add the variable to `ALL_TRACKERS`.

### Wrong `platform` type

Using `"unit3d"` for a Gazelle tracker (or vice versa) causes the adapter to send the wrong API request. The scheduler will log a `fetch` error or return garbled data. Check the tracker's tech stack. Most UNIT3D sites document `/api/user`, and most Gazelle sites use `/ajax.php`.

### Wrong `apiPath`

Each platform has a default API path (see the field reference table above). Setting `apiPath: "/api/user"` on a Gazelle tracker will cause every poll to fail with 404. Match what the platform actually serves.

### `draft: true` left in a finished entry

If `draft: true`, the entry is filtered out at runtime and never shown to users. Remove the field or set `draft: false` when you're done.

### Invalid content category names

The `contentCategories` array only accepts the fixed allowed list. A typo like `"Movie"` instead of `"Movies"` will fail validation. The list is case-sensitive.

### `color` not a valid hex code

The `color` field must be a full six-digit hex string starting with `#`. Shorthand hex (`#fff`) and named colors don't work. Use real hex.

### Logo path points to a missing file

If you set `logo: "/tracker-logos/mytracker.svg"` but the file doesn't exist in `public/`, the image will 404 and show broken in the UI. Add the file or set `logo: ""`.
