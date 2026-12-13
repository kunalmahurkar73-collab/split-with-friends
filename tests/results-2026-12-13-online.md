# Online storage checks ? 13 December 2026

PASS: JavaScript syntax and calculation regression checks.
PASS: Database transaction checks: valid creation, reads, equal shares, remainder allocation, edits, deletion, rename, stale-write rejection, wrong/missing codes, direct-table denial, cross-trip payer/participant/edit/delete rejection, decimal/empty/duplicate split rejection, and used-friend protection.
PASS: Public HTTP API: independent reader opens saved data, exact Goa settlement, subset split, leftover rupee, invalid split rejection, stale-write rejection, expense edit/delete, and direct reads of all four tables denied.
Test fixture TEST_online_1797148824315 was removed after verification. Transaction tests were rolled back.
Security advisor findings are intentional: four tables have row security with no public policies (all direct access denied), and the explicitly public code-checking function runs with special permissions. See docs/ONLINE_STORAGE.md for its access model.
Full visible browser walkthrough and physical-phone testing remain pending; no claim is made that those passed.
