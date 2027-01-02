# Sashiko Sync and Recovery

Open **More → Sync & Backup** to export a credential-free inventory backup, review a backup for restore, or download the previous local copy. A connected browser also offers **Sync Now**, **Reload From GitHub**, and **Disconnect GitHub**. Restore reviews compare record IDs and report added, changed, and removed records. Confirming a restore keeps a copy on the device and starts a backup download before changing the local inventory. The restore then follows the usual sync checks.

## When sync needs attention

- Finish or cancel an open item before refreshing inventory. Sync checks run on open, focus, visibility return, or reconnect when the app can refresh safely. Changes made during a write remain pending for the next save.
- A save first reads the current inventory and its revision in the same response. It compares that inventory with the verified baseline and sends the write with the revision it read. A failed read, unexpected remote change, newer schema, or suspicious bulk removal stops the write.
- If GitHub has changed, pending edits stay on the device. Download a backup to review them. **Reload From GitHub** keeps pending edits as a separate downloadable recovery copy. Use the backup and current inventory to reconcile overlapping changes before reapplying edits. Sashiko pauses on any changed baseline. Stylographic can merge supported non-overlapping changes.
- A cache from a previous build can be viewed locally. If it differs from GitHub and has no verified baseline, review or export it before explicitly reloading. This protects previously unsynced edits from being overwritten.
- Open tabs share pending work within a browser. If another tab changes it, reopen the stale tab before editing or syncing again. If a write from another browser or device wins first, GitHub rejects the stale revision.
- The inventory remains schema 3. Existing legacy use and color-family migrations run on read. Item edits retain fields the form didn't change, including exact legacy quantities, blank color family, role text, and unknown metadata.

The preview uses synthetic records and separate browser storage. GitHub access is disabled in that preview. Review quantity and allocation policy separately if the app needs a structured reservation or stock ledger.
