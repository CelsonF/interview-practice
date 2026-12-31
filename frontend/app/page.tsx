import { AccordionCard } from "@/components/AccordionCard";
import { Chip } from "@/components/Chip";
import { Hero } from "@/components/Hero";
import { Panel } from "@/components/Panel";
import { PaletteSwatch } from "@/components/PaletteSwatch";
import { StackBadge, type Stack } from "@/components/StackBadge";
import { TabSwitcher } from "@/components/TabSwitcher";
import { ToastDemo } from "@/components/ToastDemo";
import { XPBar } from "@/components/XPBar";

const PHASES = [
  { n: 1, label: "Deterministic core", detail: "SRS + pepe-retrieval, no AI" },
  { n: 2, label: "First agent", detail: "Curator plans your session" },
  { n: 3, label: "Voice", detail: "read-aloud + Coach" },
  { n: 4, label: "Conversation", detail: "self-dialogue + Interlocutor" },
  { n: 5, label: "Free production", detail: "Corrector, in Portuguese" },
];

const STACK_CHIPS: { stack: Stack; color: "java" | "cs" | "react" | "ng" }[] = [
  { stack: "java", color: "java" },
  { stack: "csharp", color: "cs" },
  { stack: "react", color: "react" },
  { stack: "angular", color: "ng" },
];

const DRILL_SAMPLE: { stack: Stack; q: string; a: string }[] = [
  {
    stack: "java",
    q: "What's the practical difference between `synchronized` and a `ReentrantLock`?",
    a: "Both give mutual exclusion, but ReentrantLock adds tryLock (non-blocking acquire), fair-queuing, and interruptible waits — synchronized blocks can't back off or time out.",
  },
  {
    stack: "react",
    q: "When does `useMemo` actually pay for itself?",
    a: "Only when the recomputation is expensive relative to a render, or the memoized value's identity matters for downstream memoization (e.g. a dependency of another useMemo/useEffect). Otherwise it's overhead, not optimization.",
  },
  {
    stack: "csharp",
    q: "What does `IAsyncEnumerable<T>` buy you over `Task<List<T>>`?",
    a: "Streaming — the caller can start processing the first item before the rest exist, and `await foreach` composes with cancellation tokens per-item instead of only at the call boundary.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-16">
      <div className="flex items-center gap-4 border-b border-line pb-4">
        <span className="text-xs font-extrabold tracking-wide text-paper">
          ENGLISH<span className="text-amber">.</span>PRACTICE
        </span>
        <XPBar
          levelName="Level 1 · Push"
          xp={40}
          xpNext={100}
          className="flex-1"
        />
      </div>

      <Hero
        kicker="English practice · frontend bootstrap"
        title={
          <>
            Say it <span className="text-amber">before</span> you read it.
          </>
        }
        lead={
          <>
            This is the componentized follow-up to the Phase&nbsp;0 scaffold —
            the reusable pieces below are ported from{" "}
            <code>interview_prep_celson.html</code> (see{" "}
            <code>docs/LEGACY-EXTRACTION.md</code>), the working prototype this
            app is being rebuilt from. Real functionality lands in{" "}
            <b className="text-paper">Phase 1</b>.
          </>
        }
      />

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-extrabold uppercase tracking-[1.6px] text-amber-d">
          Build order
        </h2>
        <Panel>
          <ol className="flex flex-col gap-3">
            {PHASES.map((p) => (
              <li key={p.n} className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber text-[11px] font-bold text-background">
                  {p.n}
                </span>
                <span className="text-sm font-semibold text-paper">
                  {p.label}
                </span>
                <span className="text-xs text-muted">{p.detail}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-extrabold uppercase tracking-[1.6px] text-amber-d">
          How a session will feel
        </h2>
        <p className="text-xs text-muted">
          A preview of the two interaction shapes carried over from the old
          prototype — the actual quiz bank and pitch content aren&apos;t wired
          up yet, this is the shell they&apos;ll plug into.
        </p>
        <div className="overflow-hidden rounded-xl border border-line bg-panel">
          <TabSwitcher
            className="p-1"
            tabs={[
              {
                id: "drill",
                label: "⚡ Retrieval drill",
                hint: "answer out loud, then reveal",
                content: (
                  <div className="flex flex-col gap-3 p-4">
                    <div className="flex flex-wrap gap-2">
                      <Chip label="All" active count={DRILL_SAMPLE.length} />
                      {STACK_CHIPS.map(({ stack, color }) => (
                        <Chip
                          key={stack}
                          label={stack}
                          color={color}
                          count={
                            DRILL_SAMPLE.filter((d) => d.stack === stack).length
                          }
                        />
                      ))}
                    </div>
                    <div className="flex flex-col gap-2">
                      {DRILL_SAMPLE.map((d, i) => (
                        <AccordionCard
                          key={d.q}
                          eyebrow={<StackBadge stack={d.stack} />}
                          title={d.q}
                          defaultOpen={i === 0}
                        >
                          <p className="rounded-lg bg-panel-2 p-3 text-sm leading-relaxed text-paper">
                            {d.a}
                          </p>
                        </AccordionCard>
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                id: "pitch",
                label: "🎤 Speak first",
                hint: "structure over script",
                content: (
                  <div className="flex flex-col gap-3 p-4">
                    <AccordionCard
                      title="Tell me about a bug that took you a while to track down."
                      defaultOpen
                    >
                      <p className="rounded-lg bg-panel-2 p-3 text-sm leading-relaxed text-paper">
                        Answer out loud first, in English, before revealing any
                        model answer — the point of this Skill is retrieval
                        under time pressure, not reading a script.
                      </p>
                      <p className="mt-2 border-l-2 border-line pl-3 text-xs italic text-muted">
                        `read-aloud` / `self-dialogue` (Phase 3–4) will add real
                        timing and correction here.
                      </p>
                    </AccordionCard>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-extrabold uppercase tracking-[1.6px] text-amber-d">
          Feedback primitive
        </h2>
        <Panel>
          <ToastDemo />
        </Panel>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-extrabold uppercase tracking-[1.6px] text-amber-d">
          Ported design tokens
        </h2>
        <Panel>
          <PaletteSwatch />
        </Panel>
      </section>
    </main>
  );
}
