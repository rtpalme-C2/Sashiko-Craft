# Sashiko-Craft
Sashiko Craft is an app used to track my Sashiko related inventory which includes fabrics, thread, notions and other items.


## Shared app standard
The approved family reference is [App family standard 2.0](https://github.com/rtpalme-C2/Stylographic/blob/main/APP_FAMILY_STANDARD.md).
For maintenance, read DESIGN_SYSTEM.md, APP_MANAGEMENT.md and applicable app-specific guidance in the private rtpalme-C2/life-stuff-data repository through the connected GitHub account.

Use Title Case, the app's muted palette, responsive controls/cards, separate Filters and Sort, clear total/result scope, and compact sync/More controls where appropriate. Preserve specialized workflows and image standards. Treat the standard as a target until this app's implementation and regression/device checks establish conformance.

This documentation update does not change app code, data, schemas or existing sync behavior. Never claim automatic merging, backup-file restore or completed device QA merely because the guide describes them.

## Inventory and recovery

Inventory opens in **All Items** with all stock statuses. Use the counted **Fabric**, **Thread**, and **Notions** cards to browse those groups. In Notions, use **Category** under Filters to show Stencils, Tools, Needles, or Notions individually. Reference remains available in All Items. Card counts cover each group across all statuses. **Summary** counts records across the whole inventory. Select a Summary card to open All Items with the matching status applied. This clears prior search and filters and retains sort. The count by Search shows results after search and filters. **Clear All** resets search and filters and retains sort. Blank sort values follow populated values in either direction.

Quantities are stored as entered and can include units. A Project designation identifies an item's use. Order and depletion states are set on the item. See [Sync and Recovery](SYNC_RECOVERY.md) before replacing a local copy or restoring a backup.

Run the focused regression suite with `python3 tests/run-regression.py` on macOS. Set `SASHIKO_JSC` to a JavaScriptCore shell path on another platform. The suite uses synthetic data and mocks GitHub I/O.
