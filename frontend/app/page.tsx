import { Panel } from "@/components/Panel";
import { PaletteSwatch } from "@/components/PaletteSwatch";

const PHASES = [
  { n: 1, label: "Deterministic core", detail: "SRS + pepe-retrieval, no AI" },
  { n: 2, label: "First agent", detail: "Curator plans your session" },
  { n: 3, label: "Voice", detail: "read-aloud + Coach" },
  { n: 4, label: "Conversation", detail: "self-dialogue + Interlocutor" },
  { n: 5, label: "Free production", detail: "Corrector, in Portuguese" },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-16">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-bold uppercase tracking-[3px] text-amber-d">
          English practice · frontend bootstrap
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-paper sm:text-5xl">
          Say it <span className="text-amber">before</span> you read it.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          This is a Phase&nbsp;0 scaffold — a static shell for checking the
          stack and the ported design language before any real feature work
          starts. See <code>docs/ARCHITECTURE.md</code> and{" "}
          <code>docs/ROADMAP.md</code> at the repo root for the plan.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] font-extrabold uppercase tracking-[1.6px] text-amber-d">
          Build order
        </h2>
        <Panel>
          <ol className="flex flex-col gap-3">
            {PHASES.map((p) => (
              <li key={p.n} className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-amber text-[11px] font-bold text-ink">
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
          Ported design tokens
        </h2>
        <Panel>
          <PaletteSwatch />
        </Panel>
      </section>
    </main>
  );
}
