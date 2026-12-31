interface XPBarProps {
  levelName: string;
  xp: number;
  xpNext: number;
  className?: string;
}

export function XPBar({ levelName, xp, xpNext, className = "" }: XPBarProps) {
  const pct = xpNext > 0 ? Math.min(100, Math.max(0, (xp / xpNext) * 100)) : 0;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="flex items-center justify-between text-[10.5px] text-muted">
        <span>{levelName}</span>
        <span>
          <b className="text-amber">{xp}</b>/{xpNext} XP
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-panel-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-d to-amber transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
