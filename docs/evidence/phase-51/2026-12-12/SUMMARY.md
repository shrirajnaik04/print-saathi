# Phase 51 evidence (round 13), 2026-12-12

- `web-suite-tail.txt`: full browser suite after the review fixes: 1,963 passed, 24 skipped, 0 failed; size: JS 49,877 of 61,440 B gzip, CSS 7,610 of 15,360 B. The lint error shown there (a test file) was fixed before the commit; the commit's pre-commit hook ran lint, typecheck, unit and script tests.
- The first full run (before the review fixes) had the two known load-sensitive `shell.spec.ts` tests fail (lazy PDF page); both passed when run alone.
- RED first: makeRoom.test (5, then 4 more for the review), layouts.test (9 a page), cards.test (3); round13.spec's resize test failed with the fix switched off ("covers part of photo" shown); cards.spec's turn test failed on Whole photo (rotate 270°) before the review fix.
- `release/`: release 1.0.325-ef09b0d (sha256 08eb36ea35b24e5ce0822fa7bf02e05f14397bd1c4126f7b6a8a5456ff0a8c8e): release-smoke.json pass, cards/ (release-cards) pass on API 35. First tries failed on the emulator, not the app: storage not ready right after boot, then the emulator's "System UI isn't responding" popup over the screen (dismissed with Wait).
