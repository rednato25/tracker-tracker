# OldToons (OT)

| Field        | Value                               |
| ------------ | ----------------------------------- |
| Platform     | UNIT3D                              |
| Base URL     | `https://oldtoons.world`            |
| API Endpoint | `https://oldtoons.world/api/user`   |
| Auth Method  | Query parameter: `?api_token=TOKEN` |
| Enrichment   | N/A                                 |
| Auth Style   | N/A                                 |

## Notes

Standard UNIT3D. Nothing special here.

## Slots

**Profile Card:** username · group (no avatar or join date, UNIT3D platform)

**Badges:** `warned` (shows up only if `warned === true` in the API response)

**Stat Cards:** `seedbonus`, `login-deadline` (loginIntervalDays: 90)

**Progress:** none

## Classes

The Next Rank, Groups and Rules pages are login-gated; a member supplied their
text on 2026-12-10. Ranks are checked automatically every night, and every line
of a rank has to be met. The order below follows the site's Groups page, so the
seeding ranks sit after Veteran.

| Class      | Requirements                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------------- |
| User       | 0.40 ratio                                                                                         |
| PowerUser  | 1 TiB total upload (512 GiB real), 0.40 ratio, 1 month                                             |
| SuperUser  | 5 TiB total upload (1 TiB real), 0.40 ratio, 2 months                                              |
| ExtremeUser | 20 TiB total upload (2 TiB real), 0.40 ratio, 3 months                                             |
| InsaneUser | 50 TiB total upload (3 TiB real), 0.40 ratio, 6 months                                             |
| Veteran    | 100 TiB total upload (5 TiB real), 0.40 ratio, 1 year                                              |
| Seeder     | 0.40 ratio, 1 month, 5 TiB seeding size, 1 month average seed time                                 |
| Archivist  | 0.40 ratio, 3 months, 10 TiB seeding size, 2 months average seed time                              |

Real upload excludes upload bought with BON and upload from donations. The
UNIT3D API reports only the total, so the real-upload row is stored as a
condition the app cannot check. The Next Rank page also conflicts with rule
12.5 about the later thresholds: the page asks for 1, 2, 3 and 5 TiB of real
upload from SuperUser to Veteran, while the rule states 2, 5, 10 and 20 TiB.
That conflict is left as an unresolved note in the registry.

Seeding size and average seed time are not in the UNIT3D API either. OldToons is
not on the profile-read list, because its rules forbid scraping website pages,
so those conditions stay unknown until a manual value is entered.

## Rules source

The same member-supplied copy of the Rules page (2026-12-10) sets the account
minimum ratio at 0.40 and the Hit and Run rule at 48 hours for any torrent with
10% or more downloaded. Uploads must be seeded for 72 hours non-stop, which is a
separate upload rule and not the per-torrent Hit and Run figure. The full rules
text, including the six most important rules and the 28.11.2026 change to rank
promotions, is in the registry's `fullRulesMarkdown`.
