# Build plan

1. **Design the phone flow.** Sketch trip creation, the trip overview, the expense form, and settlement results in `design/`. Include empty states and the browser-only notice.
2. **Build the page layout.** Create `index.html`, `css/styles.css`, and `js/app.js` using plain browser features so there is nothing to install.
3. **Add trips and friends.** Require your name, add you to the crew, label you throughout, and support identity selection for older trips. Save the identity per trip in this browser.
4. **Add expenses.** Capture purpose, payer, rupee amount, and selected friends; allow edits and confirmed deletion, with clear input errors.
5. **Calculate and explain balances.** Calculate in whole rupees, divide equally with consistent rounding, and show short settlement suggestions. Keep calculation logic in `js/calculations.js`.
6. **Check the complete flow.** Verify calculations, refresh persistence, edits, deletion, invalid entries, and phone usability. Include every check in `docs/ACCEPTANCE.md`. Record cases and results in `tests/`.
7. **Document and save version 1.** Add opening instructions and storage limits to `README.md`, then commit and push the reviewed app. Deploy after the app works.
8. **Move sharing online later.** Connect the existing Supabase project, add trip links and shared editing, define access rules, and test the same trip on two phones before enabling sharing.

## Folder structure
```text
index.html             # Created during the build
AGENTS.md              # Codex instructions
README.md              # Created during the build
css/                   # Styles
js/                    # App behaviour and calculations
docs/PRD.md            # Product requirements
docs/BUILD_PLAN.md      # This plan
design/                # Screen designs
tests/                 # Test cases and results
```

Only product documents are created at this stage; app files and the remaining folders follow during the build.
