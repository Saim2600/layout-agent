# Approach

## 1. How I structured the LLM prompt

The system prompt has four sections:

- **Canvas rules** — explains the dual coordinate system (`x/y` absolute + `nx/ny/nw/nh` normalized) and the recomputation rules for when dimensions change.
- **Semantic role hints** — maps node names/content to design roles (headline, product, badge, CTA) so the LLM can understand instructions like "make the headline bigger" without the user specifying an ID.
- **Transformation rules** — explicit numbered rules for the most common operations: aspect ratio conversion, positional moves, scaling, color changes. This constrains the LLM to use the right math instead of guessing.
- **Strict output format** — the LLM must return only a JSON object with `{ explanation, updatedLayout }`. No markdown fences, no prose outside the JSON.

The current layout JSON is embedded at the end of every system prompt so the LLM always has complete context.

## 2. How I handle JSON transformations safely

Two-layer strategy:

1. **LLM does the reasoning** — figures out *which* nodes to change and *what values* to use. It returns the full updated layout JSON.
2. **Server validates output** — `validateLayout()` checks that `rootNodes` is a non-empty array, `nodes` is an object, and every root node ID actually exists in nodes. If validation fails, the server returns an error rather than saving a broken layout.

For the most safety-critical operation (aspect ratio conversion), I also provide `resizeArtboard()` as a pure helper function. If needed, this can replace or override the LLM's math entirely.

Parsing uses try/catch with a JSON-extraction fallback: first tries `JSON.parse(rawText)`, then falls back to extracting the first `{...}` block with a regex. This handles cases where the LLM accidentally adds a prefix sentence.

## 3. How I maintain conversation context

Each request sends the last 6 `{role, content}` message pairs as conversation history to Claude. This lets follow-up instructions like "make it bigger" or "move it lower" refer correctly to the previously mentioned element.

The layout itself is not stored in message history (that would bloat the context with large JSON repeatedly). Instead, the full current layout is always embedded fresh in the system prompt, so the LLM always sees the up-to-date state.

## 4. Trade-offs and what I'd improve with more time

**Trade-offs made:**
- The LLM returns the entire layout JSON, not just a diff. This is simpler and more reliable but expensive for large layouts. A diff/patch approach would reduce tokens.
- Normalized coordinates are used for proportional transforms, but fine-grained pixel adjustments still rely on the LLM doing the math, which isn't always precise.
- The wireframe preview uses CSS percentage positioning (from `nx/ny/nw/nh`), which is simple but doesn't handle overlapping layers well visually.

**What I'd improve:**
- **Action-based output**: have the LLM return `{ action: "resize_artboard", params: { width, height } }` and execute deterministic code on the server. This makes transforms 100% reliable.
- **Undo/redo**: store layout history in an array so users can step back.
- **Layer panel**: show a sidebar listing all layer names for direct selection.
- **Canvas rendering with Fabric.js or Konva**: replace the CSS wireframe with an actual canvas renderer that shows the real images and text.
- **Streaming responses**: use the Anthropic streaming API so the explanation appears token-by-token rather than after a delay.
