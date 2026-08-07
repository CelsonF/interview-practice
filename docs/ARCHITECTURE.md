# Architecture — English-practice app

This is the architecture for what `interview-practice` is becoming: a full English-learning app built around a Skills/Agents split, growing out of the single-file pitch/drill tool already in this repo. See [`ROADMAP.md`](./ROADMAP.md) for the build order and [`LEGACY-EXTRACTION.md`](./LEGACY-EXTRACTION.md) for what the original file contributes to this.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | **Next.js 15**, App Router | AI response streaming (correction, roleplay, feedback) is the core of this app, and that's a well-trodden path in Next (Server Actions + edge runtime) vs. TanStack Start, where the equivalent (TanStack AI) is still beta. Existing App Router familiarity means the saved time goes into pedagogical content instead of framework learning curve. Revisit if the app ever becomes majority offline-first with complex local state — that's where TanStack Start/DB would actually win. |
| Backend | **NestJS** | Per project requirement |
| Database | **PostgreSQL** | Per project requirement |

## The governing rule

Two layers, deliberately separated:

- A **Skill** knows *how to run one exercise*. It's deterministic-first: `requiresAI`/`requiresAudio` default to `false`, and a Skill with both `false` keeps working even if the AI API is down or the user is out of credits.
- An **Agent** knows *what exercise to run* and *whether the learner got it right*. It's the only layer allowed to call an LLM with judgment involved.

**A Skill without an Agent still works** (deterministic/offline mode — SRS drills, deck browsing). **An Agent without Skills does nothing.** This gives graceful degradation for free: if the AI provider is down, the deterministic skills (retrieval drills, dual-subtitle, rhythm-sync) keep running.

```
┌─────────────────────────────────────────────┐
│  AGENTS — decide what to run, judge results  │
│  Curator · Examiner · Coach · Corrector ·    │
│  Interlocutor · Diagnostician                │
└──────────────────┬────────────────────────────┘
                    │ orchestrate
┌──────────────────▼────────────────────────────┐
│  SKILLS — know how to run one exercise         │
│  pepe-retrieval · read-aloud · self-dialogue · │
│  scene-description · shadowing · ... (11 total)│
└──────────────────┬────────────────────────────┘
                    │ persist to
┌──────────────────▼────────────────────────────┐
│  CORE — Postgres: SRS state, learner profile,  │
│  telemetry                                     │
└─────────────────────────────────────────────────┘
```

Full contracts, the complete 11-technique Skill catalog, the 6-role Agent roster, and the copyright rules for lyric-adjacent techniques live in the two agents that build against them — kept there rather than duplicated here, so there's one source of truth instead of two that can drift:

- **`.claude/agents/app-skill-builder.md`** — `Skill<TInput,TAttempt,TResult>` contract, the 11-technique table, the three reference implementations (pepe-retrieval, read-aloud, self-dialogue), copyright handling.
- **`.claude/agents/app-agent-builder.md`** — `Agent` contract, the 6-role roster (Curator/Examiner/Coach/Corrector/Interlocutor/Diagnostician), the hard-rules-as-code principle, telemetry requirements.

## Data model

The shared Postgres schema every Skill and Agent persists through:

```sql
learner          (id, native_lang, target_level, goals[])
deck             (id, learner_id, name, domain)        -- "tech interview", "daily"
card             (id, deck_id, source_text, target_text, ipa, audio_url, tags[])
srs_state        (card_id, learner_id, ease, interval_days, due_at, reps, lapses)
attempt          (id, learner_id, skill_id, card_id, payload_json, score,
                  latency_ms, created_at)
weakness         (learner_id, kind, key, severity, last_seen_at)
                 -- kind: phoneme | grammar | lexical_gap | collocation
session          (id, learner_id, plan_json, started_at, completed_at)
agent_run        (id, session_id, agent_id, model, tokens, cost_cents, latency_ms)
```

`agent_run` is not optional scaffolding — it's the only way to notice LLM cost creeping up before it's a surprise, personal-use or not.

## Project agents — quick reference

| Agent | Use it for |
|---|---|
| `frontend-specialist` | Bootstrapping the Next.js 15 app skeleton |
| `backend-specialist` | Bootstrapping the NestJS API skeleton |
| `database-specialist` | Postgres schema + Prisma migrations for the model above |
| `app-skill-builder` | Building any new/existing Skill (`pepe-retrieval`, `read-aloud`, etc.) |
| `app-agent-builder` | Building any new/existing Agent (`Curator`, `Coach`, etc.) |
| `refactor-specialist` | Cleaning up structure once something works, without changing behavior |

## Where the old file fits

`interview_prep_celson.html` isn't being deleted or literally ported — it's kept as the design/prototype reference this architecture formalizes. See [`LEGACY-EXTRACTION.md`](./LEGACY-EXTRACTION.md) for the full breakdown of what carries over as a pattern (its Drill tab is effectively a working prototype of `pepe-retrieval`) versus what's explicitly a stopgap to replace (`window.storage`, index-keyed progress, the flat `DB` array).
