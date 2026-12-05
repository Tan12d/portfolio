# Backup and Recovery

## What needs backing up
| Asset | Where it lives | Backed up by |
|---|---|---|
| Source code, docs, content, media | Project folder | **Git** (commit and push to a remote) |
| Guestbook entries, visit counts | Firestore (`guestbook`, `visits`) | _Nothing automatic yet_ |
| Secrets (API keys) | Local env file + host settings | The owner's password manager (never git) |
| Mascot source art | `characters/` | Git |

## Current state
- The code is only as safe as the last pushed commit. _Note: at the time of writing, recent work was not committed._
- Firestore has **no scheduled backups** configured.

## Recommended
1. **Code:** commit and push regularly to a private or public remote (e.g. GitHub `Tan12d`).
2. **Firestore:** occasionally export data (Firebase console → Firestore → Import/Export, needs a storage bucket on the Blaze plan), or copy the collections with a small script using the REST API.
3. **Secrets:** keep a copy of each key in a password manager; they can also be re-created at each provider.

## Recovery
- **Broken code:** `git log` → `git checkout <good-commit>` (or revert), then redeploy.
- **Broken deploy:** roll back from the host (see [DEPLOYMENT.md](DEPLOYMENT.md)).
- **Lost Firestore data:** restore from the latest export; without one, guestbook entries are lost and visit charts restart from zero.
- **Leaked key:** revoke it at the provider, create a new one, update the env file and host settings.
