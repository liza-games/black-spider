# Working on Black Spider (Чёрный паук)

Instructions for Claude, in any tool (Claude Code or a claude.ai chat with this repo and a sandbox).
The README (in Russian) describes the game and has the full developer notes.

## The one rule

**`src/` is the source of truth. Never edit generated files** (anything in `build/`), and never
hand-write a whole-game HTML file: it cannot be merged back. Every change goes into the files under
`src/`, then you build.

## Loop for every change

1. Pull the latest `main` (or the branch you are told to use).
2. Edit the files in `src/` (where things live is below).
3. Run `node build.mjs`. It needs plain Node 18+ only, with no `npm install` and no network.
   It checks the rules below and stops with a file:line message if something is wrong. Fix it and
   build again.
4. **Show the result to play:** publish `build/game.html` as the artifact, unchanged. It is the
   whole game in one page with both languages; it picks Russian or English from the device, and the
   menu has a switch.
   - While a change is in progress and translations are not done yet, `node build.mjs --allow-missing`
     still builds (untranslated strings stay Russian in the English version).
5. When the user is happy, commit and push:
   - `src/...` (your changes), plus `tools/classes.json` if the build changed it (CI fails if it
     is stale);
   - never commit `build/`. A push to `main` deploys the site (`build/site`) to GitHub Pages.
   - Before committing, `node build.mjs` must pass without `--allow-missing`, and
     `node tools/i18n.mjs check` must say 0 / 0.
   - `node --test tools/test/*.test.mjs` must pass (logic tests: calendar dates, episode 3 examples,
     CSS scoping, translation keys). When you change game logic that has a test, run it; when you add
     logic that is easy to get wrong (dates, scoring, difficulty), add a test next to the others.
   - If Playwright is available, also run `node tools/smoke.mjs` (it plays through every stage and
     fails on any JS error). If not, CI runs it on push; check the result.

## Where things are

- `src/manifest.json`: the ordered list of all source files. Files are concatenated in this order
  into one `<style>` and one `<script>`. **A new file must be added here**, or the build fails.
- `src/markup.html`: shared page markup (menu, screens). `src/head.html`: page head.
- `src/js/core/`: boot, utilities and storage, voice, sound, music, effects, spider drawing, menu,
  end-of-episode star.
- `src/js/story/`: the stage engine (`STORIES`, `SCENES`, `openScope`/`later`/`wait`) and scenes
  used by more than one episode.
- `src/js/epN/`: episode N. An episode registers itself in `STORIES[N]` (title, status, start).
- `src/js/main.js`: wires everything together.
- `src/css/*.css`: shared styles. `src/css/epN.css`: styles for episode N only.
- `src/i18n/en.json`: English texts.

## Rules the build enforces

- **Episodes don't use each other's code.** An episode may use `js/core`, `js/story` and its own
  files. Shared code must not use episode code (only `main.js` may). If two episodes need the same
  thing, move it into `js/core` or `js/story`.
- **Each episode runs in its own scope.** The build wraps the files of `js/epN/` in one function, so
  their top-level names are private to the episode; the episode exposes itself only by registering
  in `STORIES[N]` (episode 1: `EP1`). The files of one episode must be listed next to each other in
  the manifest. Two episodes may use the same name, but an episode must not re-declare a shared name,
  and no name may be declared twice in the same scope.
- **Episode CSS applies only on that episode's screen.** The build prefixes every rule in
  `css/epN.css` with `:where([data-ep="N"])`. Write rules normally. Don't use `html`, `body` or
  `:root` there. Anything an episode shows outside its own screen (for example on a menu card)
  needs its styles in a shared CSS file.
- **No accidental class collisions.** A new CSS rule whose classes are all already used elsewhere
  stops the build. Rename the class, or, if the overlap is intended, add the selector head to
  `allow` in `tools/classes.json`.
- **Every Russian string has an English translation** in `src/i18n/en.json`:
  - The key is the Russian text exactly as the player sees it, without quotes. In template
    strings, `${...}` becomes `{0}`, `{1}`, … and the English may reorder them:
    `"Этап {0} из {1}": "Stage {0} of {1}"`.
  - Markup is split into text pieces between tags, plus `aria-label`, `title`, `alt` and
    `placeholder`.
  - The same Russian text always gets the same English.
  - `node tools/i18n.mjs extract` lists every Russian string with its location.
  - `node tools/i18n.mjs prune` removes translations that are no longer used.
- **Every file parses on its own** and ends with a newline.

## Game code conventions

- Delayed actions in episode code use `later(fn, ms)` / `await wait(ms)` (see `js/story/engine.js`),
  never `setTimeout`: they are cancelled when the player leaves the stage (or presses "Сначала"), so
  nothing fires on the next screen. Plain `setTimeout` only for removing a leftover visual effect
  (an element or a class) that must disappear even after leaving.
- Animations driven from code use `tween(ms, step, EASE.out)` (also in `js/story/engine.js`), not a
  hand-written `requestAnimationFrame` loop: it stops when the stage is left, and its promise then
  never resolves, so code after `await tween(…)` or in `.then()` doesn't run on the next screen.
  A per-frame game loop of a mini-game is fine, but its first line must be `if(!alive()) return`.
- Save progress the moment it is earned, not in a delayed callback: the callback may be cancelled.
- Saved progress goes through the helpers in `js/core/util.js` (`lsGet`, `lsStr`, …), never
  `localStorage` directly.
- No image or audio files: graphics are SVG/CSS in code, sound is synthesized (Web Audio), and the
  voice is the device's speech synthesis.
- Comments and in-game text are in Russian. The player is a small child: short, kind phrases.
