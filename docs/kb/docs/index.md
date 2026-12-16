# Tracker Tracker

Self-hosted dashboard for monitoring your private tracker stats over time.

This documentation covers the **rednato25 fork** of Tracker Tracker. The original
project is at [jordanlambrecht/tracker-tracker](https://github.com/jordanlambrecht/tracker-tracker).

## What is Tracker Tracker?

Tracker Tracker connects to your private tracker accounts and records your stats (upload, download, ratio, buffer, seed count, bonus points, etc.) over time. It polls tracker APIs on a schedule, stores the results, and charts everything so you see trends across days, weeks, and months.

The fork carries 65 active trackers and 12 draft entries. It supports UNIT3D, Gazelle, GGn, Nebulance, MAM, AvistaZ, IPTorrents, TorrentLeech, M-Team, CarPT, V3X, APIME and custom adapters.

## Quick Links

- [Installation guide](getting-started/installation.md): get running in a few minutes with Docker
- [Adding a tracker](trackers/adding-a-tracker.md): connect your first tracker
- [Troubleshooting](troubleshooting.md): something not working?

## Features

- **All your trackers in one place**: upload, download, ratio, buffer, rank, bonus points and account health across all your sites
- **Rank ladders and rules**: structured class requirements, class perks and full rules where the site publishes them
- **Rank goals and progress**: next-rank progress, remaining requirements, and per-tracker goals
- **Tracker pathways**: known recruitment routes with explicit unknown states
- **Historical charts**: watch your stats evolve over days, weeks, and months
- **qBittorrent and Transmission integration**: per-tracker torrent details, seeding counts, cross-seed stats, and live speeds
- **Tag group visualizations**: turn qBittorrent tags or Transmission labels into donut charts, bar charts, and treemaps
- **Notifications**: Discord, Telegram, and ntfy alerts for ratio drops, tracker outages, milestones, and rank changes, plus scheduled digests
