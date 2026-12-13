# Your name checks — 13 December 2026

Automated checks using the actual app script with browser storage and form substitutes:

- PASS: Create-trip form includes Your name.
- PASS: A whitespace-only name is rejected.
- PASS: Creating Goa as Kunal adds exactly one friend and saves that friend's ID as the trip identity.
- PASS: Reopening saved data preserves identity and shows You get back ₹50 for a ₹100 shared expense paid by Kunal.
- PASS: A new expense defaults to the selected self as payer.
- PASS: Expense forms label Kunal (You).
- PASS: An older trip asks which friend is you.
- PASS: Selecting Asha saves the identity, shows You owe ₹50, and leaves all old expenses unchanged.
- PASS: JavaScript syntax and existing calculation regression checks, including 200 settlement scenarios.

The eight user-facing acceptance checks are in docs/ACCEPTANCE.md. These automated checks do not replace a complete browser or physical-phone walkthrough.
