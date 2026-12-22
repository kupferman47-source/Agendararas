# Security Specification — Raras Clinic Click Counter

## 1. Data Invariants
1. **Owner-Only Visibility**: No unauthenticated visitor or non-admin authenticated user may ever `get` or `list` documents in `/button_stats/{buttonId}` or `/admins/{adminId}`.
2. **Verified Admin Gate**: Admin identity requires `request.auth != null` AND either `(request.auth.token.email == 'kupferman47@gmail.com' && request.auth.token.email_verified == true)` or an existing server-provisioned document at `/admins/$(request.auth.uid)`.
3. **Strict Counter Monotonicity (Public Writes)**: Public visitors may ONLY create a missing `/button_stats/{buttonId}` document with `count == 1` or update an existing document with `count == existing().count + 1`. Arbitrary numbers, decrements, negative values, or bulk jumps are rejected.
4. **Schema & Path Integrity**: `buttonId` path variable must match `^[a-zA-Z0-9_\-]+$` (length 2..80) and equal `incoming().buttonId`. Exact 4 keys (`buttonId`, `count`, `createdAt`, `updatedAt`) are enforced via `hasAll` + `hasOnly`.
5. **Temporal & Immutability Integrity**: `createdAt` must equal `request.time` on create and remain immutable (`incoming().createdAt == existing().createdAt`) on update. `updatedAt` must always equal `request.time`.
6. **Zero Client Escalation**: `/admins/{adminId}` forbids all client writes (`create`, `update`, `delete`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/button_stats`.
2. **Non-Admin Authenticated Read**: Signed-in user `other@gmail.com` calling `get` or `list` on `/button_stats`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email == 'kupferman47@gmail.com'` and `email_verified == false` attempting `read`.
4. **Shadow Field Injection on Create**: `{ buttonId: 'podologia-paraiso', count: 1, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), isAdmin: true }`.
5. **Shadow Field Injection on Update**: Incrementing `count` while adding `note: 'hacked'`.
6. **Arbitrary Count Inflation on Create**: `{ buttonId: 'podologia-paraiso', count: 9999, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }`.
7. **Arbitrary Count Jump on Update**: Updating `count` from `5` to `100` instead of `6`.
8. **Client-Spoofed Timestamp**: Creating or updating with a past/future client `Timestamp` instead of `request.time`.
9. **Immutable Field Mutation**: Updating `createdAt` or `buttonId` on an existing `button_stats` document.
10. **ID Poisoning / Oversized Document ID**: Writing to `/button_stats/a...` (150-char ID) or `/button_stats/bad$id!`.
11. **Non-Admin Delete / Reset**: Unauthenticated or non-admin user trying to `delete` or set `count: 0` on `/button_stats/podologia-paraiso`.
12. **Privilege Escalation**: Any client trying to `create` `/admins/$(uid)` with `{ email: 'attacker@gmail.com', role: 'admin', createdAt: serverTimestamp() }`.
