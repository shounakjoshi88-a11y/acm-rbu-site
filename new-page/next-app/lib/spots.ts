// The old bedroom book had a journal in every room (cork board, mirror, fridge,
// diary). The city book has no close-up writing surfaces: the four spreads are
// drawn with no `Sketch.mark()` calls, so Book never emits a spot and Experience's
// `SPOTS[writing.room]?.[writing.spot]` guard short-circuits. Keeping SPOTS empty
// makes sure a stale close-up can never open.

/** Legacy close-up types, kept only because Closeup.tsx still imports them. */
export type Kind = "cork" | "mirror" | "fridge" | "diary";
export type Spot = { title: string; kind: Kind; prompt: string; save: string; empty: string };

/** No journal spots in the city book. */
export const SPOTS: Record<string, Record<string, Spot>> = {};
