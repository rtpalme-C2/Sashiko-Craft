# Sashiko Craft management

Updated January 1, 2027. Beau owns the app family; Ari and Dario support maintenance.

## Start here
- Read [App family standard 2.0](https://github.com/rtpalme-C2/Stylographic/blob/main/APP_FAMILY_STANDARD.md).
- Through the connected GitHub account, read AGENTS.md, APP_MANAGEMENT.md and DESIGN_SYSTEM.md in the private rtpalme-C2/life-stuff-data repository. Read applicable app-specific guides and current source/data before editing.
- App entry: sashiko-craft-inventory.html. Data: private life-stuff-data/sashiko-inventory.json. Current code schema: 3; verify before each task.

## Shared maintenance rules
Use Title Case, the app's own muted palette, responsive controls/cards, separate Filters and Sort, explicit total scope and compact sync controls where applicable. Preserve this app's specialized workflow. See [Sync and Recovery](SYNC_RECOVERY.md) for Sashiko’s verified-baseline policy and recovery controls. Verify responsive behavior and record physical-device checks separately for each release.

Fetch fresh files, use matching SHAs, preserve IDs, exact amounts, unknown metadata, history and image references. Never replace live data from starter examples or memory. Back up before migrations; preserve pending edits before recovery. Keep real user data and credentials out of public source, fixtures and previews. Do not assume automatic merging or backup-file restore until implemented and tested. Separate mocked tests, rendered checks and physical-device verification in reports.

Preserve stock quantities, units, collection/project allocations, categories and order states; do not apply Stylo's accessory retirement to sewing tools/notions.
