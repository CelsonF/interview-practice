import type { ReactNode } from "react";

export function Hero({
  kicker,
  title,
  lead,
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-3 pb-6 border-b border-line ${className}`}
    >
      <div className="text-[10.5px] font-bold uppercase tracking-[3px] text-amber-d">
        {kicker}
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-paper">
        {title}
      </h1>
      {lead ? (
        <p className="text-sm leading-relaxed text-muted max-w-xl">{lead}</p>
      ) : null}
    </div>
  );
}
