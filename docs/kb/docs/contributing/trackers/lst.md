# LST (LST)

| Field        | Value                               |
| ------------ | ----------------------------------- |
| Platform     | UNIT3D                              |
| Base URL     | `https://lst.gg`                    |
| API Endpoint | `https://lst.gg/api/user`           |
| Auth Method  | Query parameter: `?api_token=TOKEN` |
| Enrichment   | N/A                                 |
| Auth Style   | N/A                                 |

## Notes

Since late August 2026 LST wraps the user resource in a Laravel `data` envelope and adds a sibling `api_key.expires_at` (also sent as the `X-Api-Key-Expires-At` header). The adapter reads through the envelope. Bearer and `?api_token=` both authenticate. See [issue #214](https://github.com/jordanlambrecht/tracker-tracker/issues/214).

## Slots

**Profile Card:** username · group (no avatar or join date, UNIT3D platform)

**Badges:** `warned` (shows up only if `warned === true` in the API response)

**Stat Cards:** `seedbonus`, `login-deadline` (loginIntervalDays: 90), `api-key-expiry` (from `api_key.expires_at`)

**Progress:** none

## Classes

The class list has a Seedsize Path and an Upload Path that share Leech and branch after it. Ranks are updated automatically daily at 00:00 UTC. Download slots and the other listed perks are not requirements.

### Seedsize Path

| Class      | Requirements                                                              | Perks                                                                       |
| ---------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Leech      | 0 B seedsize; ratio below 0.40 disables downloads                          | none                                                                        |
| Crab       | 0 B seedsize; ratio above 0.40                                             | 5 download slots                                                            |
| Goldfish   | 100 GiB seedsize; ratio above 0.60; 1 month; average seed time 1 week      | 10 download slots; Lostimg image host access; torrent deletion log          |
| Lobster    | 500 GiB seedsize; ratio above 0.70; 2 months; average seed time 2 weeks     | 15 download slots; ability to send invites; Lostimg access; deletion log    |
| Sailboat   | 10 TiB seedsize; ratio above 1.00; 6 months; average seed time 2 months     | 25 download slots; personal freeleech; image replacement bypass; invite ability; Lostimg access; Invites forum; deletion log |
| Ship       | 20 TiB seedsize; ratio above 1.50; 1 year; average seed time 3 months       | 50 download slots; personal freeleech; image replacement bypass; invite ability; Lostimg access; Invites forum; H&R immunity; deletion log |
| Cargo Ship | 50 TiB seedsize; ratio above 2.00; 2 years; average seed time 6 months      | 75 download slots; personal freeleech; image replacement bypass; invite ability; Lostimg access; Invites forum; H&R immunity; deletion log |

### Upload Path

| Class     | Requirements                                                                           | Perks                                                                       |
| --------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Dolphin   | 10 TiB uploaded or 2 TiB seedsize; 5 uploads; ratio above 1.00; 3 months; average seed time 2 weeks 6 days | 20 download slots; personal freeleech; skip moderation queue; invite ability; Lostimg access; deletion log |
| Whale     | 25 TiB uploaded or 6 TiB seedsize; 10 uploads; ratio above 1.00; 4 months; average seed time 1 month | 25 download slots; personal freeleech; skip moderation queue; image replacement bypass; invite ability; Lostimg access; Invites forum; H&R immunity; deletion log |
| Leviathan | 50 TiB uploaded or 20 TiB seedsize; 15 uploads; ratio above 1.50; 1 year; average seed time 3 months | 50 download slots; personal freeleech; skip moderation queue; image replacement bypass; invite ability; Lostimg access; Invites forum; H&R immunity; deletion log |
| Cthulhu   | 100 TiB uploaded or 50 TiB seedsize; 20 uploads; ratio above 2.00; 2 years; average seed time 6 months | 75 download slots; personal freeleech; skip moderation queue; image replacement bypass; invite ability; Lostimg access; Invites forum; H&R immunity; deletion log |

### Special groups

Banned, Disabled, Pruned and Validating are below the ladder. Encoder, Internal, Trustee and Torrent Moderator are above it.

## Rules source

The full rulebook and FAQ were supplied on 2026-12-16. The account ratio floor is 0.4. Any torrent downloaded past 10% must be seeded for at least 3 days, with the time completed within 21 days; completed requests need 10 days. Three active H&R warnings revoke downloads, while 5 active or 15 inactive warnings ban the account. Accounts are disabled after 90 days without login or seeding and are soft-deleted 120 days after being disabled.

The full text is in `fullRulesMarkdown`. Seedsize, average seed time and uploaded-torrent count are not in the UNIT3D user API, and LST is not on the profile-read list, so those conditions stay unknown until a manual value is entered.
