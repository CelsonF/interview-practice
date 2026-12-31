"use client";

type ChipColor = "amber" | "java" | "cs" | "react" | "ng";

interface ChipProps {
  label: string;
  count?: number;
  color?: ChipColor;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const COLOR_CLASSES: Record<ChipColor, string> = {
  amber: "bg-amber border-amber",
  java: "bg-java border-java",
  cs: "bg-cs border-cs",
  react: "bg-react border-react",
  ng: "bg-ng border-ng",
};

const DOT_CLASSES: Record<ChipColor, string> = {
  amber: "bg-amber",
  java: "bg-java",
  cs: "bg-cs",
  react: "bg-react",
  ng: "bg-ng",
};

export function Chip({
  label,
  count,
  color = "amber",
  active = false,
  onClick,
  className = "",
}: ChipProps) {
  const stateClasses = active
    ? `text-background ${COLOR_CLASSES[color]}`
    : "text-muted bg-panel border-line hover:text-paper hover:border-amber-d";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-bold transition ${stateClasses} ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 flex-shrink-0 rounded-full ${DOT_CLASSES[color]}`}
      />
      <span>{label}</span>
      {count !== undefined && (
        <span className="text-[10.5px] font-semibold opacity-65">{count}</span>
      )}
    </button>
  );
}
