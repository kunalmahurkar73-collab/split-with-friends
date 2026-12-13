# Split with friends — Product requirements

## Problem statement
Group trips create shared costs that are hard to track in chats and spreadsheets. Friends need a simple way to record spending, see fair balances, and settle up with fewer payments.

## Target users
Small groups of friends travelling together, primarily using phones and paying in Indian rupees.

## User personas
- **Trip organiser:** Sets up the trip, adds friends, and helps the group settle up.
- **Friend who pays:** Quickly records an expense and chooses who shares it.
- **Friend settling up:** Wants a clear amount and person to pay without doing calculations.

## User journey
1. Enter your name and a trip name; join the crew automatically as “You”, then add friends.
2. Open the trip and add an expense: purpose, payer, rupee amount, and included friends.
3. Review expenses, each person's balance, and suggested payments.
4. Correct or delete mistakes; balances update immediately.
5. Use the settlement list to pay outside the app.
6. In the later online version, share the trip link so everyone can view and update the same trip on their phones.

## Key pain points
- Expenses get lost in group chats.
- Different expenses include different friends.
- Manual calculations cause mistakes and awkward discussions.
- Long payment chains make settling up confusing.
- Account creation slows down occasional use.

## Success metrics
For an initial trial with five people:
- At least four create a trip and record an expense without help within two minutes.
- At least four correctly explain their balance and next payment without help.
- All calculation checks pass, including rounding; total balances always equal zero.
- Saved trips survive refresh in the same browser, and core actions work at a 360-pixel phone width without sideways scrolling.

## MVP scope
Version 1 is a phone-friendly app made with plain HTML, CSS, and JavaScript. Open `index.html` to use it; no installation or login is required. Save trips in this browser using local storage (the browser's built-in storage). Support creating and reopening trips, managing friends and expenses, equal splits, balances, and settlement suggestions.

Show prominently that data stays in this browser. Version 1 does not offer a working group-sharing link: opening a link on another phone will not copy or synchronise its data. Online storage and shared editing come in a later step.

## Assumptions
- Everyone with a future shared link is trusted to view and edit the trip; there are no private roles.
- Amounts are whole rupees only, with no paise; reject decimal amounts.
- Split leftover rupees consistently in the friends' saved order so shares add up exactly.
- Positive balance means money to receive; negative means money to pay. The payer may be outside the selected split group.
- Suggest direct payments between people who owe and people owed, keeping the list short. An exact minimum number of payments is not promised in version 1.
- Clearing browser data loses version 1 trips. Payments happen outside the app.

## Features (must-have vs nice-to-have)
**Must-have**
- Require your trimmed, non-empty name on trip creation; add you once, default new expenses to you as payer, and label you throughout. Show “You owe”, “You get back”, or “You’re all square”. Save your identity per trip in this browser. Existing trips ask you to select a friend or add yourself without changing old expenses; allow changing who is you. Prevent removing the selected self until another friend is selected.
- Create and reopen named trips; add friends with distinct, non-empty names.
- Add, edit, and delete expenses with purpose, payer, positive amount, and at least one selected friend.
- Split equally among selected friends; show total spending, balances, and a clear “who pays whom” list.
- Save after changes, provide useful empty states and errors, and confirm deletion.
- Prevent removing a friend used in an expense until that expense is updated or removed.
- Use readable labels, large touch controls, and clear local-only storage notices.

**Nice-to-have / later**
- Online storage with a shared trip link and updates across phones.
- Export and restore a backup; copy a settlement summary.
- Mark payments as completed, attach receipts, or support unequal splits and other currencies.
