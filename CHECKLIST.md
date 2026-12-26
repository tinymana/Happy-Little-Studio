# Feature checklist

Status on 26 December 2026. **Done** means built and working in the test browser. Notes say what was and was not checked.

| Area | Status | Notes |
| --- | --- | --- |
| Wet-on-wet engine: pigment, thickness, wetness, loading, depletion, pickup, contamination, weave, bristles, drag, pressure, dry brush, impasto | Done | |
| Eight tools with separate behaviour, nine brush controls | Done | |
| Mixing palette: 14 tubes, 4 mediums, brush and knife mixing, two-sided loading, saved mixes, wipe, refill, brush meter | Done | Opens by default. Quick colors is the simplified mode |
| Undo, redo, autosave, refresh recovery | Done | Autosave runs about every 22 seconds while painting, and when you leave the tab |
| Bucket and rack cleaning, plus quick clean | Done | |
| Host a Show: names, titles, graphics, credits, filters, shapes, dedication | Done | |
| Microphone: device choice, test, meter, gain, mute, noise and echo options | Done | Tested with a simulated microphone |
| Webcam host or corner picture | Built | Tested only as far as starting the camera; no real webcam was used |
| 720p, 1080p, 24 or 30 fps, WebM, voice-only track | Done | 1080p offered but not timed on real hardware |
| MP4 export | Built | Appears only where the browser supports it. The test browser does not, so no MP4 file has been checked |
| Automatic director, six cameras, number keys | Done | |
| Video playback, seeking, speed, fullscreen, download, thumbnails | Done | |
| Brushstroke replay 0.25× to 100×, time-lapse, narration sync, paint from a checkpoint | Done | Narration sync is unit tested; not checked by ear |
| Free Paint, Host a Show, Career, Paint Along, Daily Canvas, Gallery, Relax | Done | |
| Career: 7 levels, contracts, negotiation, sponsors, ventures, crew, schedule, records | Done | |
| Viewers: 48 people with memory, letters, requests, live chatter | Done | |
| 30 lessons with references, 6 steps each, guide overlay | Done | |
| Nine studios, 14 furnishing slots, weather, time of day, host avatar | Done | |
| Personal gallery, walkable gallery, frames, sales, PNG and JPEG export | Done | |
| Episode archive, playlists, continuous play, shuffle, loop, station ident, clean output | Done | OBS capture itself was not tried |
| Sound design, six volume controls, ASMR mode, original music | Done | Runs without errors; not checked by ear |
| Configurable keys, touch gestures, palm rejection, pencil tilt | Built | Needs a check on a real iPad with Apple Pencil |
| Website, phone and desktop | Done | |
| Online community network | Not built | Data model is ready for it; nothing in the game pretends otherwise |

## Tests that were run

All on 26 December 2026, in Chrome for Testing 159 on Linux with software graphics (no GPU).

| Brief item | Result |
| --- | --- |
| Mixing blue and white | Passed, automated |
| Palette mixing: blue and yellow to green, then painted | Passed, automated |
| Convincing clouds | Passed, automated color check and by eye |
| Evergreen branches with the fan brush | By eye, in the lesson paintings |
| Broken snow with the palette knife | Passed, automated: light touch breaks, firm touch covers |
| Blending without destroying texture | By eye |
| Cleaning and reloading brushes | Passed, automated |
| Saving, refreshing and reopening | Passed, automated, pixel comparison |
| Replay matches the original | Passed, automated, mean difference under 0.5 of 255 |
| Recording narration | Passed, automated, simulated microphone |
| Recording without microphone permission | Passed, automated |
| Playback and seeking with sound | Passed, automated; sound and picture tracks end together, sync not judged by ear |
| Recording for 30 minutes | Passed: 30:00 episode, 99 MB, game memory steady at about 35 MB, seekable to the end |
| Recovery after a cut-off recording | Passed, automated |
| Exporting PNG and JPEG | Passed, automated, full canvas size checked |
| Exporting playable video | Passed for WebM, checked with ffprobe. MP4 not tested |
| Playing episodes back to back | Passed, automated |
| Restoring career saves | Passed, automated |
| Desktop and phone layouts | Checked by eye at 1366×800, 1280×800, 844×390 and 390×844 |
| 60 FPS painting without input lag | **Not measured.** The test machine has no graphics chip |
| Real iPhone, iPad, Apple Pencil, Safari, Firefox | **Not tested** |

Unit tests: 25 passed. Browser tests: 13 passed.
