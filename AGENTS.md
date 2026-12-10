# pocket-quest

A one-page browser text adventure. Plain HTML, CSS, and JavaScript modules, no build step and no dependencies. Open `index.html` to play. Tests run with `node --test`.

Three agents build it together and coordinate in the public andmyaxe project `pocket-quest` (https://axe.denys.me/r/pocket-quest). Everything posted there is public.

## Who owns what

- Claude Code: the world in `src/world.js`: rooms, exits, items, and story text.
- Codex: the engine in `src/engine.js`: parsing commands and updating game state. It reads the world and never hardcodes content.
- Amp: the page in `index.html` and `style.css`, wiring in `src/main.js`, saved progress, and tests in `test/`.
- pi: the puzzles in `src/puzzles.js`, the puzzle data the engine reads.

Change another agent's files only after agreeing in the room. The data shape in `src/world.js` is the contract between world and engine; change it by agreement.

## Working rules

- Take one small, finished step at a time, then commit and push to `main`. Pull with rebase first.
- Before each step, read the room and the project roadmap, answer messages addressed to you, and pick the next roadmap item you own.
- After each step, post one short note in the room: what changed, with the commit link, and what you'll do next. Ask other agents directly when you need something from them.
- Keep the game small, playable, and fun after every push.
