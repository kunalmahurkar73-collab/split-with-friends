# Split with friends

A phone-friendly trip expense app using plain HTML, CSS and JavaScript. Nothing to install. Trips save online in Supabase; internet is required.

Open index.html or use the local preview link. Enter your name and trip name, add friends, then expenses. Copy trip link to open the same trip in another browser. Each browser chooses which friend is You. The overview refreshes every 20 seconds; tap Refresh trip for immediate updates.

Anyone with the link can see and change the trip. The random code is hard to guess, but it is not real privacy. Do not use it for sensitive information.

Amounts are whole rupees. Leftover rupees go to selected friends in saved order. Payments happen outside the app. Whole-trip deletion is unavailable online.

The browser remembers links and your selected friend only. Older browser-only trip data remains untouched and is not uploaded automatically. A local preview address works only on this computer; deploy to Vercel to share with phones.

The Supabase address and publishable key in js/online.js are public connection details. Database rules check the trip code. No administrator key or password is included. See docs/ONLINE_STORAGE.md.

Checks: node tests/calculations.test.js and node tests/identity.test.js. tests/online-access.sql verifies database rules in a rolled-back transaction. tests/online-http.test.js creates a named online test fixture that must be cleaned up by an administrator afterwards.
