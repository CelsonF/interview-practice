# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single self-contained HTML file (`interview_prep_celson.html`) — a personal interview-rehearsal tool for Celson, a backend engineer (Java/C#/.NET background, most recently at Banco Inter, now freelancing on SaaS products) prepping for senior backend interviews in English, including relocation-flavored questions (e.g. Portugal). There is no build system, no package manager, no test suite, and no server — everything (HTML, CSS in `<style>`, JS in `<script>`) lives in this one file.

## Running / previewing

There are no build, lint, or test commands. To work on it, just open the file directly:

```bash
open interview_prep_celson.html
```

Persistence uses `window.storage.get/set(KEY)` (see `load()`/`save()`), an **injected async storage API, not `localStorage`**. It is expected to be provided by the host environment this file runs in. `load()` catches the case where `window.storage` doesn't exist, so the app still renders in a plain browser — it just won't persist progress and the save indicator will show "não salvo". Don't replace `window.storage` calls with `localStorage` assuming it's a bug; that's the intended persistence seam.

## Architecture

Everything is in `interview_prep_celson.html`, structured top-to-bottom as: styles → static markup shell → one `<script>` with data, state, and render functions.

**Two tabs, switched by `tab()`:**
- **Pitch** (`#p-pitch`) — a rehearsal aid for the "tell me about yourself" answer, structured as four fixed beats (NOW / SCALE / FOUNDATION / NOW WHAT) plus a set of hard follow-up Q&As and a rehearsal-rules list. Has a talk-timer and Web Speech API playback.
- **Drill** (`#p-drill`) — an 80-question flashcard quiz bank across four stacks (`java`, `csharp`, `react`, `angular`), filterable by stack/search/"review only", with per-question mastery marking.

**Data lives in plain JS constants**, not fetched from anywhere:
- `BEATS` / `QAS` — pitch content, each keyed `en`/`pt` in parallel (the UI chrome is Portuguese, but the pitch/drill *answers* are deliberately in English since the point is rehearsing English delivery).
- `DB` — the drill question bank; each entry is `{s: stack, q, a, t: [[term, translation], ...], tip}`.

**Rendering is manual string templating** (`renderPitch()`, `renderDrill()` build `innerHTML` from the data arrays above) — no framework, no diffing, no components. Re-render by re-calling these functions after any state change.

**State is plain module-level variables** (`curTab`, `lang`, `filter`, `search`, `reviewOnly`, `xp`, `marks`, `opened`), not a store/reducer. `marks`/`opened` are keyed by the drill question's index in `DB`, so **reordering or removing entries in `DB` shifts what existing saved progress points at** — append new questions rather than inserting/reordering when possible.

**Gamification**: answering a drill question for the first time awards XP (`addXP`) and levels you up through the `LEVELS` array; this is cosmetic motivation layered on top of the mark state, not separate persisted data (level is derived from `xp` via `levelInfo()`).

**i18n pattern**: the pitch tab's language toggle (`setLang`) swaps `BEATS`/`QAS` between `en`/`pt` and flips `body` class `lang-en`/`lang-pt` (driving `.pt`/`.en` CSS visibility for the few bits of static markup that have both). The drill tab has no language toggle — its questions and model answers are English-only by design.

## Editing content

When adding/editing pitch or drill content, keep both `en` and `pt` entries in sync for `BEATS`/`QAS` (drill `DB` entries are English-only, no `pt` counterpart needed). The pitch content encodes specific factual claims about Celson's work history (Banco Inter, freelance clients, AWS stack, B2 English, openness to relocation) — treat edits to `BEATS`/`QAS` text as edits to a factual personal narrative, not just copy.

## Project trajectory

This single file is evolving into a full English-learning app (Next.js 15 + NestJS + Postgres, a Skills/Agents architecture). See `docs/ARCHITECTURE.md` for the design and `docs/ROADMAP.md` for the phased build order. `interview_prep_celson.html` isn't being deleted — it's kept as the design/prototype reference documented in `docs/LEGACY-EXTRACTION.md`; its Drill tab in particular is a working prototype of the first Skill to be built (`pepe-retrieval`). Project-specific specialist agents for this build live in `.claude/agents/`.

Git flow: `main` is production, `develop` (the GitHub default branch) is staging — work happens on `develop` or feature branches off it, and gets promoted to `main` only at real milestones.
