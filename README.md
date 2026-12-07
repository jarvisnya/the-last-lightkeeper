# The Last Lightkeeper

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/jarvisnya/the-last-lightkeeper/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/jarvisnya/the-last-lightkeeper/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**One last night. One light left to keep.**

Mara returns to her father's lighthouse with a brass key and an unfinished star chart. A ferry waits beyond the reef. With Ivo, the old watchman, she must wake a machine that remembers how to bring people home.

![The lantern room](screenshots/1-start.jpg)

An original point and click adventure with three illustrated locations, an inventory, a clue-driven lens puzzle, a watchman who remembers your repairs, a field journal, contextual hints, and two complete endings. No timer and no unwinnable states. Optional sea ambience and music are synthesized in the browser.

The story, names, illustrations, item icons, sounds and game code were created for this entry. Art is rendered directly in Canvas and SVG; every asset is local and the game works offline after loading its static files. The only vendored file is make.fun's required dossier library.

## Play locally

Requires Node.js 22.18 or newer. No installation or build step is needed.

```sh
node serve.ts --port 8085
```

Open <http://127.0.0.1:8085>. Any static HTTP server can also serve `game/` directly.

Click a hotspot to look or talk. Select an object in your pockets, then click where to use it. Click the selected object again, or press Escape, to put it away. **J** opens your journal; **H** gives a contextual hint. Tab and Enter also operate the game. Sound is opt-in. Motion reduction follows the system preference and can be changed in Settings. Progress saves on this device when local storage is available.

## Validation

```sh
npm test
```

The six state tests cover the repair order, the gull exchange, the lens clues, Ivo's memory, both endings, and repeated inspections. The Chrome test plays from the initial state to the ending through the real controls, verifies saving and keyboard navigation, checks the 960×540 layout, and checks for runtime errors and external network requests:

```sh
npm install
npx playwright install chromium
npm run test:browser
```

The browser test uses installed Chrome on Windows when available; otherwise it uses Playwright's Chromium. Set `BROWSER_EXE` to use a different Chrome executable. To recapture the entry's four screenshots from actual browser gameplay, set `CAPTURE_ENTRY=1` when running the browser test. Screenshots are captured directly at 1280×720 as JPEG, with no edits or compositing.

## Bounty hand-in

`main.ts` copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes the canonical `dossier.json` using the unchanged kit library in `vendor/makefun-game.ts`. It uses only Node's standard library and produces the same bytes on repeated runs.

```sh
# PowerShell example
$env:MAKEFUN_OUTPUT_DIR="out"
node main.ts
```

Source responsibilities: `art.js` draws the world and characters; `story.js` owns the puzzle rules and save state; `main.js` handles interaction and accessible panels; `icons.js` draws inventory objects; `sound.js` synthesizes the optional soundscape.

Entered as **@darius-node** in [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

<sub>Entered on [make.fun](https://make.fun/?ref=jey2d533&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards. This is a referral link; make.fun pays the referrer a bonus on eligible winnings.</sub>
