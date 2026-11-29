# AT Sudoku
A calm, mobile-first Sudoku game for family. 中文界面，四种难度各100关。No ads, payments, accounts or external dependencies.

Play: https://AT-idi.github.io/AT-sudoku/

Features: 400 unique-solution puzzles, notes, undo, erase, hints, timer, pause, stars, best times, local automatic saves, three backgrounds, keyboard support and offline PWA.

Open once online to cache the game. iPhone: Safari → Share → Add to Home Screen. Android: browser menu → Install / Add to Home Screen. Saves stay on each device/browser. Difficulty labels reflect clue counts, not a calibrated human-solving rating.

Static site: publish the main branch root with GitHub Pages. Puzzle generation and validation: `python3 generate.py`.

## Music
The five original V3/V4 tracks are in `music.js`. Score arrays, voice harmonics/envelopes, and both multi-part arrangement methods are preserved verbatim from the supplied source. The ♫ button opens music/effects settings; the existing background button remains unchanged. Music defaults to enabled, 40%, sequential repeat. Track choice and single-track repeat are separate controls. Effects have a separate bus, switch and volume, and all sound preferences are saved separately from Sudoku progress.

Audio starts after a real tap/key gesture (mobile autoplay restriction). Backgrounding suspends the same audio context; returning resumes it without restarting the score. If Safari requires a new gesture after a phone call/screen lock, tap the game. Changing a level never invokes the music transport. Music is synthesized locally with no external samples or requests and is cached with the game for offline use.

Validation: `node tests/run.cjs`; browser tests: install `playwright@1.51.1`, `npx playwright install --with-deps chromium webkit`, then `node tests/browser.cjs` (starts its own local test server). GitHub Actions runs both suites. Mobile profiles are Chromium/Android and WebKit/iPhone emulation, not physical device certification. Real screen lock, OS audio interruptions and hardware speaker output require device testing.
