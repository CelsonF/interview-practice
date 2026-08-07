# Roadmap

Build order for the English-practice app, adapted from the original "Ordem de construção." See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the stack and contracts each phase builds against.

**Git flow for every phase below**: cut a feature branch from `develop`, PR back into `develop` (staging). Promote `develop → main` (production) only at the end of a phase that actually works end to end — not per commit.

## Phase 0 — Foundation (this pass) ✅

Repo + `main`/`develop` branches, this doc set, and the two stack-mismatch fixes in `.claude/agents/`. Done once merged to `develop`.

## Phase 1 — Deterministic core (no AI)

- [~] Postgres schema live — `learner`, `deck`, `card`, `srs_state`, `attempt` at minimum (`database-specialist`) — in progress on `feature/database-schema`; built the full 8-model set from `ARCHITECTURE.md` (adds `weakness`, `session`, `agent_run`) in one pass instead of Phase-1-minimum-only
- [ ] NestJS API skeleton (`backend-specialist`, using its Next.js/NestJS-corrected defaults from Phase 0)
- [ ] Next.js UI skeleton (`frontend-specialist`, same note)
- [ ] `pepe-retrieval` skill (`app-skill-builder`) — replaces the old static `DB` array with real SRS scheduling + persistence; use the existing Drill tab in `interview_prep_celson.html` as the UX reference (see `LEGACY-EXTRACTION.md`)
- [ ] Deck CRUD

**Ship and actually use this before touching AI.** Per the original design doc: if the product doesn't retain a user on the deterministic core alone, AI won't save it — this phase is the real test, not a placeholder to rush through.

## Phase 2 — First agent

- [ ] `Curator` (`app-agent-builder`) — short prompt, cheap swappable model, Zod-structured output
- [ ] The low-energy hard rule (`energyLevel === "low"` → 5-minute receptive-only session) implemented as actual code, not a prompt hint

This is what turns a deck into a habit — the highest-leverage single piece of the whole roadmap.

## Phase 3 — Voice

- [ ] `read-aloud` skill + `Coach` agent
- [ ] Whisper transcription → diff against target → phoneme-issue mapping
- [ ] Decide real TTS provider (browser `SpeechSynthesis`, used in the old file, is prototype-only — see `LEGACY-EXTRACTION.md`)

## Phase 4 — Conversation

- [ ] `self-dialogue` skill + `Interlocutor` agent
- [ ] Deferred correction (never interrupt the dialogue — accumulate and deliver at session end)

Flagged as the highest-value phase for this project's original purpose: the "interview" persona mode is directly what `interview_prep_celson.html` already rehearses by hand.

## Phase 5 — Free production

- [ ] `scene-description` + `translation-compare` skills
- [ ] `Corrector` agent — diffs free production, explains in Portuguese, never mid-exercise

## Deferred to last, deliberately

`shadowing`, `dual-subtitle`, `rhythm-sync` — heaviest media infra (audio/video pipelines), worst pedagogical return per dev-hour, per the original design doc's own assessment. Build these only after Phases 1–5 are working and used.

## Cross-cutting: Diagnostician

Starts synchronous at session end (maintains the weakness map, reorders the queue). The original doc's own trigger to move it to an async job (n8n) is "a few hundred users." For personal use, treat that as YAGNI — don't pre-build async infra for a scale this app may never hit.

## Copyright constraint (applies to Phases 3–5 and the deferred set)

Techniques 4/9/11 (transcription, rhythm-sync, reverse-version) were originally lyric-based in the source material. Never store or serve copyrighted lyrics — use BYO content, a licensed lyrics API, public domain material, or original AI-generated text turned into audio via TTS instead. Full detail in `.claude/agents/app-skill-builder.md`.
