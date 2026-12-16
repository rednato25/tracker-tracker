![CI](https://github.com/rednato25/tracker-tracker/actions/workflows/ci.yml/badge.svg)
![Version](https://img.shields.io/github/package-json/v/rednato25/tracker-tracker)
![Self-Hosted](https://img.shields.io/badge/self--hosted-Docker-2496ed)

[![Documentation](https://img.shields.io/badge/Documentation-→-00d4ff)](https://rednato25.github.io/tracker-tracker/)

<p align="center">
  <img src="public/img/trackerTracker_logo.svg" alt="Tracker Tracker" width="400" />
</p>

Self-hosted dashboard for monitoring private tracker stats over time. Track upload, download, ratio, buffer, seedbonus, rank, and account health across all your trackers from one place.

This is the active **rednato25 fork** of Tracker Tracker. It expands the tracker
registry, adds structured rank ladders and full rules, and adds profile reads,
rank goals, tracker pathways, and more notification options. The original
project by [jordanlambrecht](https://github.com/jordanlambrecht/tracker-tracker)
remains credited below.

## Features

- Per-tracker and fleet-wide stats with 30+ charts, login timers, and attention cards
- 65 active trackers across UNIT3D, Gazelle, GGn, Nebulance, MAM,
  AvistaZ, IPTorrents, TorrentLeech, M-Team, CarPT, V3X, APIME and custom adapters
- Structured rank ladders, class perks, full rules, and next-rank progress goals
- Tracker pathways for finding a route to another tracker
- Discord, Telegram, and ntfy notifications, including scheduled digests
- qBittorrent and Transmission integration - cross-seed tracking, activity heatmaps, speed history, etc
- Optional daily profile reads for seeding size, average seed time, and upload count
- Everything stays on your machine. No telemetry, no phoning home.

## Screenshots

<p align="center">
  <img src="docs/trackerTracker_screenshot_dashboard.png" alt="Tracker Tracker Dashboard" width="1080" />
</p>

<p align="center">
  <img src="docs/trackerTracker_screenshot_trackerPage_v2.png" alt="Tracker Tracker Dashboard" width="1080" />
</p>

You can check out a few other, longer, screenshots in the docs folder.

## Supported Trackers

The registry carries **65 active trackers** and 12 draft entries. The columns
show what is recorded in the registry: **Classes** is a class list,
**Structured ladder** is at least one class with machine-checkable conditions,
and **Full rules** is the tracker's rulebook text. A dash means that data has
not been collected yet; connection testing happens in the app when you add a
tracker.

| Tracker | Platform | Classes | Structured ladder | Full rules |
| --- | --- | --- | --- | --- |
| 0DayFiles | UNIT3D | ✅ | ✅ | — |
| Aither | UNIT3D | ✅ | ✅ | ✅ |
| AlphaRatio | Gazelle | — | — | — |
| AnimeBytes | AnimeBytes | ✅ | ✅ | — |
| AnimeZ | AvistaZ | ✅ | ✅ | ✅ |
| Anthelion | Nebulance | — | — | — |
| AvistaZ | AvistaZ | ✅ | ✅ | ✅ |
| Blutopia | UNIT3D | ✅ | ✅ | ✅ |
| BroadcasTheNet | BTN | — | — | — |
| C411 | C411 | ✅ | — | — |
| CarPT | CarPT | ✅ | ✅ | ✅ |
| Cathode-Ray.Tube | Luminance | ✅ | ✅ | — |
| CinemaZ | AvistaZ | ✅ | ✅ | ✅ |
| Concertos | UNIT3D | — | — | — |
| CZTeam | CZTeam | ✅ | ✅ | ✅ |
| DarkPeers | UNIT3D | ✅ | ✅ | ✅ |
| DigitalCore.Club | DigitalCore | ✅ | ✅ | ✅ |
| DreadVault | UNIT3D | ✅ | ✅ | ✅ |
| Empornium | Gazelle | — | — | — |
| ExecuteOrder66 | TorrentTrader | — | — | — |
| ExoticaZ | AvistaZ | ✅ | ✅ | ✅ |
| FearNoPeer | UNIT3D | ✅ | ✅ | ✅ |
| FileIplay | FileIplay | ✅ | ✅ | ✅ |
| FileList | FileList | ✅ | ✅ | ✅ |
| GazelleGames | GGn | ✅ | ✅ | ✅ |
| Great Poster Wall | Gazelle | — | — | — |
| HAWKE-UNO | Hawke | — | — | — |
| HD-Space | HD-Space | ✅ | ✅ | ✅ |
| ILoveTorzz | TorrentTrader | — | — | — |
| InfinityHD | UNIT3D | ✅ | ✅ | ✅ |
| IPTorrents | IPTorrents | ✅ | ✅ | — |
| Lat-Team | UNIT3D | ✅ | ✅ | ✅ |
| LST | UNIT3D | ✅ | ✅ | ✅ |
| Luminarr | UNIT3D | ✅ | ✅ | ✅ |
| M-Team | M-Team | ✅ | ✅ | ✅ |
| Milkie | Milkie | — | — | — |
| MoreThanTV | Gazelle | — | — | — |
| MyAnonaMouse | MAM | ✅ | ✅ | ✅ |
| Nebulance | Nebulance | — | — | — |
| NordicQuality | UNIT3D | ✅ | ✅ | ✅ |
| OldToons | UNIT3D | ✅ | ✅ | ✅ |
| OnlyEncodes | UNIT3D | ✅ | ✅ | ✅ |
| Orpheus | Gazelle | ✅ | ✅ | — |
| PassThePopcorn | Gazelle | — | — | — |
| Phoenix Project | Gazelle | ✅ | ✅ | ✅ |
| Portugas | Portugas | ✅ | ✅ | ✅ |
| PrivateHD | AvistaZ | ✅ | ✅ | ✅ |
| Racing4Everyone | UNIT3D | — | — | — |
| REDacted | Gazelle | ✅ | ✅ | ✅ |
| ReelFliX | UNIT3D | ✅ | ✅ | — |
| Retro Movies Club | UNIT3D | ✅ | ✅ | ✅ |
| RetroFlix | API /me | ✅ | ✅ | ✅ |
| RetroToon World | RetroToon | ✅ | ✅ | ✅ |
| RocketHD | UNIT3D | ✅ | ✅ | ✅ |
| SeedCore | UNIT3D | ✅ | ✅ | — |
| seedpool | UNIT3D | ✅ | ✅ | ✅ |
| SkipTheCommercials | UNIT3D | ✅ | ✅ | ✅ |
| SpeedApp | API /me | ✅ | ✅ | ✅ |
| TeamHD | TeamHD | ✅ | ✅ | ✅ |
| TorrentLeech | TorrentLeech | ✅ | ✅ | ✅ |
| TR4KER | TR4KER | ✅ | ✅ | — |
| Upload.cx | UNIT3D | ✅ | ✅ | ✅ |
| V3X | V3X | ✅ | ✅ | ✅ |
| Yu-Scene | UNIT3D | ✅ | ✅ | ✅ |
| Zenith | UNIT3D | ✅ | ✅ | ✅ |

### Draft entries

Draft entries are hidden from the Add Tracker list and need more work before
they can be added.

| Tracker | Platform |
| --- | --- |
| 720pier | Custom |
| AB Torrents | Custom |
| AsianCinema | UNIT3D |
| BeyondHD | Custom |
| Bibliotik | Custom |
| Cinemageddon | Custom |
| HD-Torrents | Custom |
| HDBits | Custom |
| Secret Cinema | Custom |
| Sportscult | Custom |
| TV-Vault | Custom |
| UHDBits | Custom |

## Download Clients

| Client       | Status       | Notes                                                                |
| ------------ | ------------ | -------------------------------------------------------------------- |
| qBittorrent  | ✅ Supported | Torrent stats, cross-seed tracking, activity heatmaps, speed history |
| Transmission | ✅ Supported | Same stats and history; labels stand in for qBittorrent tags         |
| Deluge       | 📋 Planned   |                                                                      |
| rTorrent     | 📋 Planned   |                                                                      |

## Quick Start

### Docker (recommended)

This is the rednato25 fork of Tracker Tracker. The Compose file pulls
`ghcr.io/rednato25/tracker-tracker:latest`, built from this repository's `main`
for **linux/amd64** only. The GPL-3.0 license and upstream attribution remain below.

```bash
mkdir tracker-tracker && cd tracker-tracker
```

1. Download the compose file and example env:

   ```bash
   curl -LO https://raw.githubusercontent.com/rednato25/tracker-tracker/main/docker-compose.yml
   curl -L https://raw.githubusercontent.com/rednato25/tracker-tracker/main/.env.example -o .env
   ```

2. Generate secrets and paste them into `.env`:

   ```bash
   # Run these, then copy the output into .env
   openssl rand -base64 24   # → POSTGRES_PASSWORD
   openssl rand -base64 48   # → SESSION_SECRET
   ```

3. Start the stack:

   ```bash
   docker compose up -d
   ```

4. Visit `http://localhost:3000` to set your master password and start adding trackers.

### Updating

```bash
docker compose pull && docker compose up -d
```

The reviewed migration runner applies the manifest-listed schema changes before the
server starts. PostgreSQL 18 is supported. Migration failures stop startup; keep a
database dump from before the upgrade.

### Platform and rollback

The fork image is built for **linux/amd64** only. On arm64, build the Dockerfile
locally or use an image that supports your platform; pulling the fork image on
an unsupported platform is not a supported installation path.

To roll back, pin the `tracker-tracker-app` image to a previously verified
digest or `sha-<commit>` tag, then run:

```bash
docker compose pull && docker compose up -d
```

Rolling back the image does **not** reverse database schema changes. An older
image that still runs `drizzle-kit push --force` is **not** a safe rollback
against a newer schema; restore the pre-upgrade database dump instead. Take a
database dump before upgrading and keep the previous image reference. See
[Upgrade and Rollback](docs/UPGRADE_AND_ROLLBACK.md) for the full procedure and
backup v2/v1 compatibility.

### Using an external database

If you already run Postgres, remove the `tracker-tracker-db` service and `depends_on` block from `docker-compose.yml`. Set `DATABASE_URL` in your `.env` and remove `POSTGRES_PASSWORD` and `POSTGRES_USER`.

### Local Development

Requires Node.js 24+, pnpm, and PostgreSQL.

```bash
pnpm install
cp .env.example .env.local
# In .env.local, set DATABASE_URL to your local Postgres and SESSION_SECRET
node --env-file=.env.local scripts/db/migrate.mjs
pnpm dev
```

Unit tests run with `pnpm test:run`. The browser smoke suite runs with `pnpm test:e2e` against a production build (`pnpm build` first) and a throwaway `tracker_tracker_e2e` database on the same Postgres server, which it wipes on every run; create that database once with `createdb tracker_tracker_e2e` and initialize it with `DATABASE_URL=postgresql://.../tracker_tracker_e2e node scripts/db/migrate.mjs`.

## Configuration

| Variable            | Required | Default           | Description                                         |
| ------------------- | -------- | ----------------- | --------------------------------------------------- |
| `POSTGRES_PASSWORD` | Yes\*    | —                 | Database password                                   |
| `SESSION_SECRET`    | Yes      | —                 | Signs session cookies **and** wraps your encryption key (min 32 characters). Never rotate it after setup. See [Locked Out?](#locked-out-recovering-a-lost-master-password) |
| `TZ`                | No       | `UTC`             | Timezone for cron schedules and log timestamps      |
| `PORT`              | No       | `3000`            | Port the app listens on                             |
| `LOG_LEVEL`         | No       | `info`            | Log verbosity: `error`, `warn`, `info`, `debug`     |
| `POSTGRES_USER`     | No       | `postgres`        | Database user                                       |
| `POSTGRES_DB`       | No       | `tracker_tracker` | Database name                                       |
| `DATABASE_URL`      | No\*     | _(auto-built)_    | Override to use an external Postgres instance       |
| `SECURE_COOKIES`    | No       | _(auto)_          | Set `true` for HTTPS. Auto-enabled by `BASE_URL`.   |
| `DISABLE_LOGIN_LOCKOUT` | No   | _(unset)_         | Set `true` to stop failed-attempt lockouts being enforced, for when you have locked yourself out, because the in-app toggle sits behind the login you cannot reach. Also suppresses enforcement on the backup-restore password check. Failed attempts are still counted, and a successful login clears them. Unset it once you are back in. |

\* Set either `POSTGRES_PASSWORD` (bundled DB) or `DATABASE_URL` (external DB).

You configure everything else (polling interval, privacy mode, proxy, backups) in the app's Settings page after login.

## Data & Volumes

| Host path        | Container path  | Contents                                |
| ---------------- | --------------- | --------------------------------------- |
| `./data/backups` | `/data/backups` | Scheduled backup files                  |
| `./data/logs`    | `/data/logs`    | Application log files                   |
| `pgdata` (named) | PG data dir     | PostgreSQL database (managed by Docker) |

## Locked Out? Recovering a Lost Master Password

There is no "forgot password" email. This is a single-user app with no mail server. Instead, the app container ships a recovery command:

```bash
docker exec -it tracker-tracker-app tt-recover --check    # can I recover? writes nothing
docker exec -it tracker-tracker-app tt-recover            # dry run, prompts for the new password
docker exec -it tracker-tracker-app tt-recover --apply    # commit
```

**Take a database dump first.** It costs seconds and it is the one step you cannot add later:

```bash
docker exec tracker-tracker-db sh -c \
  'pg_dump -U "$POSTGRES_USER" tracker_tracker' > tracker-tracker-backup.sql
```

**Do not edit `password_hash` by hand.** Every secret in the database (tracker API tokens, download client credentials, notification configs, your TOTP secret) is encrypted with a key derived from your master password. `UPDATE app_settings SET password_hash = ...` lets you log in with a key that decrypts nothing, and orphans all of it permanently with no error message. `tt-recover` recovers the real encryption key, re-encrypts every secret under the new password, clears the lockout counter, and rewrites the hash in a single transaction. A successful `--apply` also revokes all read-only integration tokens in that same transaction; a failed recovery rolls the revocation back. `--check` and the dry run change nothing.

Two things it needs, and one thing it refuses:

- `SESSION_SECRET` must be byte-identical to what the instance has been running with. It is the only thing that can unwrap the stored encryption key.
- `-it` on `docker exec`, so the password can be typed at a hidden prompt instead of landing in your shell history. (`--password '<pw>'` exists for scripting, but it is visible in `ps`.)
- If `app_settings.encrypted_scheduler_key` is NULL (cleared by an emergency lockdown, a nuke, or a failed restore), recovery is impossible and the tool aborts rather than orphaning your data. Restore a dump from before that point.

Lost your authenticator too? Add `--disable-totp` to clear 2FA in the same transaction.

Full walkthrough, including running against an external database: **[Lost Master Password](https://rednato25.github.io/tracker-tracker/reference/password-recovery/)**.

## Adding a Tracker

1. Click **+ Add Tracker** in the sidebar
2. Select from the registry or enter details manually
3. Paste your API token (found in your tracker's security/API settings)
4. The app validates the connection and starts polling automatically

## Documentation

Full documentation is available at **[rednato25.github.io/tracker-tracker](https://rednato25.github.io/tracker-tracker/)**.

Covers installation, tracker setup, the tracker registry, tracker-specific class and rule notes, features (proxies, TOTP, backups, download clients, notifications), and troubleshooting.

## Contributing

PRs welcome. Areas where help matters most:

- **New trackers & missing data**: copy [`src/data/trackers/_template.ts`](src/data/trackers/_template.ts), fill in what you know, and submit a PR. Partial entries are fine. Set `draft: true` and CI will accept it. Filling in user classes, rules, release groups, and banned groups on existing trackers is just as valuable.
- **Download client adapters**: qBittorrent and Transmission are supported. Deluge and rTorrent need adapters. See `src/lib/download-clients/adapters/` for the pattern.
- **Tracker verification**: testing a tracker against a live account and reporting what works helps greatly.
- **Security auditing**: check out SECURITY.md for threat surface info.
- **Responsiveness**: feedback from different screen sizes is welcome.
- **Data visualization**: contributions for charts, graphs, and faster ways to read the data are welcome.
- **Custom platform adapters**: trackers on custom platforms need bespoke adapters.

Tracker Tracker was created by [Jordan Lambrecht](https://github.com/jordanlambrecht). This fork is maintained by
[rednato25](https://github.com/rednato25).

## Architecture

- **Next.js 16** (App Router)
- **PostgreSQL** + **Drizzle ORM**
- **ECharts**
- **node-cron**
- **Argon2**
- **jose**

## License

[GPL-3.0](LICENSE)
