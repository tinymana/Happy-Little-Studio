# Development

Node 22 or newer. TypeScript, Vite, Three.js. No runtime services.

## Ideas that shape the code

- **One GL context.** The paint engine and Three.js share it, so painting textures are used directly in the 3D studio. The engine calls `begin()` before its passes and the studio calls `resetState()` before rendering.
- **Everything is an op.** Player actions go through `PaintWorld`, which logs them. Saving, replay, time-lapse and branching all use that list.
- **Pure logic is separate.** Career, viewers, director, timeline and daily prompts have no DOM or GL and are unit tested.
- **Screens are functions** in `src/ui` built on the small helpers in `dom.ts`.

## Storage

IndexedDB `happy-little-studio`: `kv` (settings, career, playlists), `paintings` (details and thumbnail), `paintdata` (state, op list, checkpoints, gzipped in a worker), `episodes`, `chunks`.

## Adding things

- **Lesson:** add an entry in `src/lessons/lessons.ts`, then `npm run lessons:render -- your-lesson-id`. That paints the reference and every step picture with the real engine.
- **Studio or furnishing:** `src/studio/catalog.ts`, then handle its id in `room.ts`.
- **Title art:** replace `public/assets/branding/title-art.webp` and `logo.webp`. The menu is separate and needs no changes.
- **Online network:** episodes already carry show, season, episode, theme and duration as plain data next to a single video file, and the player takes any list of episodes. A future service can supply that list. Nothing in the game pretends to be online today.

## Tests

- `npm test`: pigments, replay timing, checkpoints, director, career, content, WebM indexing.
- `npm run test:e2e`: painting, palette mixing, undo, knife, save and reopen, replay accuracy, export, menus, career, recording, silent recording, recovery, back-to-back playback. Set `CHROME` to use a specific browser.
- `tools/lab.html` with `node tools/lab.mjs script.js out` runs brushwork scripts and saves pictures.
