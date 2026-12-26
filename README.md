# Happy Little Studio

A cozy oil painting simulator where you are the artist and the host. Paint with wet, blendable oils, mix your own colors on a real palette, talk your way through it, and finish with your own television episode.

An original game by Tiny Mana Studios. Everything runs in the browser; paintings, recordings and careers stay on the player's device.

- **Website:** `/` with a live scrap of wet canvas you can paint on
- **Game:** `/play/`

## Run it

```bash
npm install
npm run dev        # http://localhost:5173 (site) and /play/ (game)
npm run build      # typecheck + production build in dist/
npm test           # unit tests
npm run test:e2e   # browser tests (needs a Playwright Chromium)
```

## Publish

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and pushes `dist/` to the `gh-pages` branch. In the repository settings, Pages should be set to **Deploy from a branch**, `gh-pages`, `/ (root)`. The build uses relative paths, so it also works on a custom domain.

## Where things are

| Folder | What lives there |
| --- | --- |
| `src/paint` | The oil paint engine: pigments, brushes, strokes, undo |
| `src/replay` | Brushstroke replay and timing |
| `src/recording` | Microphone, compositor, director, recorder, WebM indexing |
| `src/studio` | 3D studios, props, weather, host avatar, TV cameras |
| `src/audio` | All sound, synthesised in code |
| `src/career` | Career economy, viewers, letters, Daily Canvas |
| `src/lessons` | 30 lessons and the scripted hand that painted their pictures |
| `src/app`, `src/ui` | Session, stage, broadcast control and screens |
| `src/site` | Landing page |
| `art` | Ian's original logo and key art |

More: [DEVELOPMENT.md](DEVELOPMENT.md), [PAINT_ENGINE.md](PAINT_ENGINE.md), [RECORDING_SYSTEM.md](RECORDING_SYSTEM.md), [CHECKLIST.md](CHECKLIST.md), [ASSET_MANIFEST.json](ASSET_MANIFEST.json).
