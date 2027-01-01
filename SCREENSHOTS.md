# v4.0.0 Screenshots

Take these before the v4 release. Each one has a placeholder image in `static/img/release-template/v4.0.0/`.

Use test data only. Settings screens may change if [budget-board#1246](https://github.com/teelur/budget-board/pull/1246) merges, so take them after that is decided.

To replace a placeholder, add `<name>.png` to that folder, change `<name>-placeholder.svg` to `<name>.png` in the pages listed, and delete the SVG.

- [ ] `user-management`: Settings > User Management, with a few test users. Used in `docs/administration/users.mdx`, `release-notes/release-v4.0.0.mdx`.
- [ ] `database-backups`: Settings > Database Backups, with a schedule and a few backups. Used in `docs/administration/backups.mdx`, `release-notes/release-v4.0.0.mdx`.
- [ ] `notification-inbox`: The header bell open, with a few notifications. Used in `docs/features/notifications.mdx`, `release-notes/release-v4.0.0.mdx`.
- [ ] `notification-destinations`: Settings > Notifications, external destinations section (use fake URLs). Used in `docs/features/notifications.mdx`.
- [ ] `recurring-this-month`: Recurring Transactions page, This month view with several statuses. Used in `docs/features/transactions/recurring-transactions.mdx`, `release-notes/release-v4.0.0.mdx`.
- [ ] `recurring-calendar`: Recurring Transactions page, Calendar view. Used in `docs/features/transactions/recurring-transactions.mdx`.
- [ ] `goal-forecast`: A debt goal page with the payoff forecast and strategy. Used in `docs/features/goals.mdx`, `release-notes/release-v4.0.0.mdx`.

Before releasing, this should print nothing:

```bash
grep -rn -- "-placeholder.svg" docs release-notes
```
