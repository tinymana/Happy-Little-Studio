# Recording system

## Flow

`Broadcast` (src/app) runs the show: countdown, titles (6.5 s), live, masterpiece reveal (7 s), credits (9 s), save. `Compositor` draws every frame to its own 2D canvas. `canvas.captureStream()` supplies the video track, and the audio engine's broadcast bus supplies one mixed track of microphone, brush sounds, room and music. Button sounds never reach the broadcast bus, and the microphone is never played through the speakers.

The player's screen and the broadcast are separate renders of one shared WebGL context, so menus, cursors and toolbars cannot appear on tape, and switching cameras never interrupts a stroke.

## Director

`director.ts` is plain logic with no rendering. Activity (strokes, mixing, cleaning, talking, signing, finishing) raises a request; a cut happens only after the current shot's minimum length. A manual camera choice is held for 20 seconds. Finishing locks the masterpiece shot.

## Files

- Formats are detected at run time with `MediaRecorder.isTypeSupported`. MP4 (H.264 + AAC) is offered only where the browser really supports it; otherwise WebM.
- Chunks are written to IndexedDB every 2 seconds, so memory does not grow with length.
- On stop, WebM files get a real duration, exact cluster sizes and a seek index (`webm.ts`). Media is copied by Blob slices, not loaded into memory.
- An optional second recorder keeps a voice-only track.
- Leaving the tab pauses recording.

## Recovery

An episode is marked `recording` until it is finished. On the next launch, any such episode with a stale heartbeat is finalised from its chunks and offered to the player.

## Privacy

`getUserMedia` runs only after the player taps "Turn on microphone" or picks a webcam option. There is no network code in the recording system.

## Known limits

- Time-lapse videos are recorded in real time. On a slow graphics chip they come out longer than the length chosen, rather than dropping strokes.
- The host webcam and its microphone are captured together only as separate tracks mixed at the compositor, so lip sync depends on the camera's own delay.
