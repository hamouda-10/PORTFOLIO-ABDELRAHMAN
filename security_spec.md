# Security Specification — Portfolio Visit Counter

## 1. Data Invariants
1. Only the single document `/site_metrics/visits` may be read or written publicly. All other paths and collections are denied by default (`match /{document=**}`).
2. No collection listing (`allow list`) is permitted anywhere, preventing scraping.
3. No deletion (`allow delete`) is permitted on `/site_metrics/{metricId}`.
4. Document creation is only permitted for `metricId == 'visits'` with exact keys `['count', 'updatedAt']`, `count` equal to `865` or `866`, and `updatedAt == request.time`.
5. Document updates are only permitted for `metricId == 'visits'`, restricted to `affectedKeys().hasOnly(['count', 'updatedAt'])`, with `incoming().count == existing().count + 1`, `incoming().count >= 865 && incoming().count <= 100000000`, and `incoming().updatedAt == request.time`.
6. No PII (`email`, `phone`, `ip`, `userAgent`) is stored in Firestore.

## 2. The "Dirty Dozen" Adversarial Payloads (All MUST fail with PERMISSION_DENIED)
1. **Arbitrary Collection Write:** Write to `/users/attacker` -> Denied by global catch-all.
2. **Invalid Metric ID:** Create `/site_metrics/other_doc` -> Denied (`metricId == 'visits'` fails).
3. **Oversized/Poisoned Path ID:** Get/Create `/site_metrics/..%2F..` -> Denied (`isValidId` + `metricId == 'visits'`).
4. **Collection List Scrape:** `list /site_metrics` -> Denied (`allow list: if false`).
5. **Counter Inflation Attack:** Update `/site_metrics/visits` setting `count: existing.count + 500` -> Denied (`incoming().count == existing().count + 1`).
6. **Counter Reset / Decrement Attack:** Update `/site_metrics/visits` setting `count: 0` or `count: existing.count - 1` -> Denied.
7. **Shadow / Ghost Field Injection:** Update `/site_metrics/visits` with `{ count: existing.count + 1, updatedAt: serverTimestamp(), isAdmin: true }` -> Denied (`hasOnly(['count', 'updatedAt'])`).
8. **Type Poisoning Attack:** Update `/site_metrics/visits` with `{ count: "999", updatedAt: serverTimestamp() }` -> Denied (`data.count is int`).
9. **Timestamp Forgery:** Update `/site_metrics/visits` with `{ count: existing.count + 1, updatedAt: new Date(2000, 0, 1) }` -> Denied (`data.updatedAt == request.time`).
10. **Float Increment Attack:** Update `/site_metrics/visits` with `{ count: existing.count + 1.5, updatedAt: serverTimestamp() }` -> Denied (`data.count is int`).
11. **Initial Seed Tampering:** Create `/site_metrics/visits` with `{ count: 999999, updatedAt: serverTimestamp() }` -> Denied (`incoming().count == 865 || incoming().count == 866`).
12. **Counter Deletion Attack:** Delete `/site_metrics/visits` -> Denied (`allow delete: if false`).
