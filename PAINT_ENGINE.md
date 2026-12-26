# Paint engine

WebGL2, half-float textures, no geometry beyond quads. `src/paint/shaders.ts` holds the model; `engine.ts` runs the passes; `stroke.ts` turns pointer samples into dabs; `world.ts` ties canvas, palette, brush and history together.

## What is stored

| Texture | Contents |
| --- | --- |
| `s0` RGBA16F | Wet paint: absorption K for R, G and B, and scattering S, multiplied by paint volume |
| `s1` RG16F | Paint volume (height) and volume × fluidity (how thin it is) |
| `dry` RGBA16F | Ground or dried paint: linear colour and height |
| Reservoir, 96×32 of the same pair | What each part of the brush is holding |

The palette is a second surface run by the same code, so mixing there obeys the same rules as mixing on canvas.

## Colour

Mixing is Kubelka-Munk: volumes of K and S add, and colour is worked out from the total. That is why blue and yellow make green, why a little phthalo goes a long way, and why white kills a dark mix slowly. The film colour accounts for thickness over the ground, so thin paint is transparent.

## One dab

1. Copy the affected rectangle to a scratch texture.
2. **Brush pass:** every reservoir texel looks at the paint under it and works out contact, deposit and pickup.
3. **Canvas pass:** every pixel under the footprint computes the same exchange, drags wet paint along the stroke, optionally softens, then adds the brush's paint.

Contact depends on pressure, bristle length noise, canvas weave, local paint height, remaining load, and tool stiffness. A dry brush or light knife therefore touches only the high spots and breaks up. Each dab is swept from the previous one, so fast strokes have no gaps. Rates are normalised by step length, so results do not depend on frame rate.

The knife is a rigid blade: thin, wide, large reservoir, high threshold. Below about 0.7 pressure it deposits; above that it scrapes.

On the palette the working tip is capped in size, pickup continues even when the brush is full (so colours keep folding together), and a tap reloads the brush from that spot.

## Tools

`tools.ts` is the only place tools differ, apart from footprint shape. There are no stamps of trees or mountains anywhere in the game. The lesson pictures are produced by `src/lessons/brushwork.ts`, which calls the same stroke functions a player's pointer does.

## Determinism, undo, replay

Pointer samples are quantised before use, and every random value comes from a stored seed, so replaying an op list on the same device gives the same picture (the automated test allows a mean difference of 0.5/255). Different graphics chips can round differently, so a checkpoint of the full state is kept about every 60 operations and replays seek from those. A checkpoint is skipped if a later undo reaches behind it.

Undo stores only the changed rectangle, as GPU textures, up to 60 steps or a memory budget (90 to 380 MB depending on canvas detail).

## Sizes

Canvas units are 64 per inch. A 24×18 canvas is 1536×1152 at Standard, 1280×960 on most phones, and 2304×1728 at High. Exports use the real canvas resolution.
