# Legacy extraction — what `interview_prep_celson.html` is worth to the new app

This catalogs what's reusable from the original single-file tool as the new Skills/Agents architecture (see [`ARCHITECTURE.md`](./ARCHITECTURE.md)) gets built. Nothing here is code to literally port — the new stack is Next.js/NestJS/Postgres, not vanilla JS/CSS/`window.storage`. It's a record of *patterns and decisions already made once*, so they don't get re-derived from scratch or accidentally contradicted.

## Design tokens

The `:root` custom properties in `interview_prep_celson.html` are a coherent, already-tuned dark palette:

| Token(s) | Role |
|---|---|
| `--ink`, `--panel`, `--panel2`, `--panel3` | Background + layered surfaces |
| `--amber`, `--amber-d` | Primary accent (brand color) |
| `--paper`, `--muted`, `--line` | Text and borders |
| `--java`, `--cs`, `--react`, `--ng` | Per-stack accent colors, used to color-code tags/chips by category |
| `--green`, `--red` | Success / danger-or-overtime state |

Plus: a monospace type stack (`JetBrains Mono` etc.) and an uppercase, letter-spaced "kicker" label convention (`.kick`, `h2`) used consistently for section labels.

**This is a candidate seed for the new app's Tailwind theme — not an assumption.** Whether the "dev-tool aesthetic" (dark, monospace, amber accent) is right for a broader English-learning product, versus something warmer/more approachable, is a real design decision to make deliberately in Phase 1, not inherit by default.

## Component patterns

| Old (`interview_prep_celson.html`) | Becomes | Notes |
|---|---|---|
| Sticky tab switcher (`.maintabs`/`.mt`, `tab()`) | Top-level mode nav | Pitch vs. Drill → whatever the new top-level modes are (Practice / Progress / Review, etc.) |
| XP/level bar (`.xpbar`, `LEVELS` array, `addXP`/`updXP`/`levelInfo`) | Session-summary gamification | Fully worked-out leveling math already exists here. **Guardrail carried over from the architecture doc**: never let this override the low-energy graceful-degradation rule — a bad day still needs to reduce scope, not get streak-shamed into full sessions. |
| Drill accordion (`.q`/`.qhead`/`.qbody`, `renderDrill`, `mark()`) | `pepe-retrieval` skill UI + a primitive `Examiner` | **This is the important one.** The existing Drill tab — show question, answer out loud, reveal, self-mark Got it/Review — is already a working, non-persisted, non-AI prototype of exactly what Phase 1 needs to formalize. Use it as the literal UX reference when building `pepe-retrieval`. |
| Filter chips with live counts (`.chip[data-s=...]`, `chips()`) | Skill/technique filter UI | Color-coded dot + count pattern, straightforward to carry forward |
| Toast (`.toast`, `toast()`) | Shared transient-feedback primitive | Used for level-ups and marks; generic enough to reuse as-is conceptually |
| `speak()` (Web Speech API wrapper) | Precursor to the audio skills | Flag for Phase 3: production `read-aloud`/`self-dialogue`/`shadowing` will likely need real TTS for a consistent voice, not the browser's `SpeechSynthesis` — this function is a prototype, not the production answer |
| Rehearsal timer (`toggleTimer`, threshold color shift green→amber→red) | Timing feedback for `read-aloud`/`self-dialogue` | The threshold-based visual escalation is a nice, reusable interaction idea |
| `en`/`pt` parallel data + class toggle (`BEATS`/`QAS`, `setLang`, `.pt`/`.en`) | Already the architecture's own rule | Maps 1:1 onto "exercises stay in English, `Corrector` explains in Portuguese" — the old file already discovered this split independently |

## Logic patterns worth keeping the *shape* of

- **Debounced persistence** — `save()` batches writes 400ms after the last change instead of on every keystroke/click. Directly informs how `attempt` and `srs_state` updates should be batched client-side before hitting the NestJS API, instead of firing a request per interaction.
- **Data-driven rendering from flat arrays** — `DB`, `BEATS`, `QAS` are structured data; `renderDrill`/`renderPitch` are pure projection functions over that data. This is the same shape `Skill.generate()`/`evaluate()` formalizes, just without persistence, typing, or AI evaluation.

## Explicitly flagged as prototype-only — do not port as-is

- **`window.storage.get/set`** — an injected, non-standard storage API. Replaced entirely by Postgres via the NestJS API. Not a pattern to preserve, just a stopgap the original file used because it had no backend.
- **`marks` keyed by array index** (`marks[d.i]`) — already documented as a footgun in this repo's `CLAUDE.md` (reordering `DB` silently reassigns saved progress). The new schema's stable `card.id` primary key fixes this by construction — worth noting explicitly as a problem being *solved*, not inherited, by the rebuild.
- **The flat, undifferentiated `DB` array** — 80 hardcoded Java/C#/React/Angular questions with no persistence, no per-user state, no SRS. Becomes seeded, per-skill-typed `card` rows in Postgres instead of a static JS constant.
