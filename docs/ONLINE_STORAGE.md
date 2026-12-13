# Shared trip storage

The existing Mumbai Supabase project uses the Free plan: $0/month within free limits. No new project, paid upgrade, or other paid service was created.

| Table | Columns |
|---|---|
| Trips | id, name, link_code (a one-way fingerprint of its random link code), version, created_at |
| Friends | id, trip_id, name, position (stable order for leftover rupees) |
| Expenses | id, trip_id, purpose, paid_by, amount_rupees, created_at |
| Expense shares | expense_id, trip_id, friend_id, share_rupees |

| Action | Rule |
|---|---|
| Create | Anyone; the database generates a fresh 256-bit random code |
| Read/add/edit | Present the exact trip code; no login required |
| Remove expense | Anyone with the trip code |
| Remove friend | Anyone with the code, only if the friend is unused by expenses |
| List all trips / delete entire trip | Not available through the public app or API |
| Read/write a table directly | Blocked for public clients; row security is enabled on every table |

All public operations go through `trip_api`, a database function that checks the trip code before accessing its data. It has a fixed empty search path, explicit table names, restricted execution grants, and no dynamic SQL. Its special permission is intentional: public clients cannot bypass it to access the tables. Internal trip and friend IDs alone grant no access.

Every write locks that trip and checks its version. If another device saved first, the app asks you to refresh rather than silently overwrite their changes. Expenses and shares save together or not at all. The server validates names, positive whole-rupee amounts, unique same-trip participants, and same-trip payers. It calculates equal shares itself, assigning any leftover rupees in friend order. There is a practical limit of 100 friends and 10,000 expenses per trip.

The browser uses only a publishable key and the project address. These are intentionally public connection details, not administrator access. No database password, service-role key, or secret API key belongs in the app or repository.

**Anyone who gets the link can read and change the trip. The random code makes guessing difficult, but it is not real privacy.** People can forward links. The You label proves nothing about identity, and there is no owner-only edit or reliable author history. Keep trip links out of public commits and screenshots you share. Public trip creation has no per-person rate limit; this version is for small trusted groups, not anonymous mass use.

Trip codes stay in the URL fragment (after `#`); the page sets a no-referrer policy. The browser remembers only trip links and its chosen friend ID; trips and expenses load from Supabase. Previous local-only data remains untouched under its old storage key and is not automatically uploaded. Internet is required; failed saves are shown rather than reported as successful.

The app refreshes the trip overview every 20 seconds and has a Refresh trip button. Forms are not replaced while you are typing. Whole-trip deletion is intentionally absent in this online version.
