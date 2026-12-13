# Split with friends

Track trip expenses, split them among friends, and see who pays whom. No login or installation required.

Enter your name when creating a trip: you join the crew automatically and are labelled “You”. New expenses default to you as payer. Your trip shows what you owe or get back. Older trips ask which friend is you; you can choose a listed friend or add yourself. Use “Change who is you” to correct the selection. This selection is saved per trip in this browser, not an account.

Open `index.html` in your browser. Add a trip, add friends, then record expenses. Use the Expenses, Balances, and Settle up tabs. Expenses can be edited or deleted.

Data saves automatically in this browser only. Use the same browser and address to return to your trips. Clearing browser storage removes them. A link does not share trip data with another phone yet. No online database is used.

Amounts are whole rupees. If a split leaves a remainder, the first selected friends in saved order cover ₹1 extra. Settlement suggestions keep payments short; they do not guarantee the mathematical minimum. Payments take place outside the app.

The app works without internet; optional Google Fonts fall back to standard fonts when offline.

Folders: `css/` styles, `js/` behaviour and calculations, `docs/` product plans, `design/` visual references, `tests/` verification.

Calculation checks (if Node is available): `node tests/calculations.test.js`.
