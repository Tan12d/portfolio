# Database

The site uses **Cloud Firestore** (Firebase project `tanmoy-portfolio`) through its REST API from server routes. There is no SQL database and no migrations. Without Firebase keys, both collections fall back to in-memory storage that resets on restart.

## Diagram
```
guestbook (collection)            visits (collection)
└─ {auto id} (document)           └─ {YYYY-MM-DD} (document, one per day)
   ├─ name     string ≤40            ├─ direct    integer
   ├─ message  string ≤280           ├─ search    integer
   └─ at       string (ISO time)     ├─ social    integer
                                     ├─ referral  integer
                                     └─ fresh     integer (first-time visitors)
```
No relationships between collections.

## guestbook
- Written by `POST /api/guestbook` (trimmed: name 40, message 280 chars).
- Read by `GET /api/guestbook`: 50 newest, ordered by `at` descending.
- Older entries saved by another app in the same project use different fields (`createdAt`, `emoji`) and are not shown, because they have no `at` field.

## visits
- One document per UTC day, updated with atomic `increment` field transforms (`POST /api/visits`).
- Read with `batchGet` for the last 140 days (`GET /api/visits`).
- Anonymous: no IDs, IPs or cookies.

## Indexes and constraints
- Ordering by `at` uses Firestore's automatic single-field index.
- Constraints are enforced in the API routes and the security rules (see [SECURITY.md](SECURITY.md)).

## Backups
See [BACKUP_RECOVERY.md](BACKUP_RECOVERY.md).
