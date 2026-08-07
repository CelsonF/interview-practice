const TOKENS: { name: string; className: string; hex: string }[] = [
  { name: "ink (bg)", className: "bg-ink", hex: "#14161a" },
  { name: "panel", className: "bg-panel", hex: "#1e2126" },
  { name: "panel-2", className: "bg-panel-2", hex: "#262a30" },
  { name: "panel-3", className: "bg-panel-3", hex: "#2f343b" },
  { name: "amber", className: "bg-amber", hex: "#f5a623" },
  { name: "amber-d", className: "bg-amber-d", hex: "#c77f16" },
  { name: "paper", className: "bg-paper", hex: "#e8e6e1" },
  { name: "muted", className: "bg-muted", hex: "#8a8f98" },
  { name: "line", className: "bg-line", hex: "#31353c" },
  { name: "java", className: "bg-java", hex: "#e8873f" },
  { name: "cs", className: "bg-cs", hex: "#9b7ede" },
  { name: "react", className: "bg-react", hex: "#5ac8e6" },
  { name: "ng", className: "bg-ng", hex: "#e05c5c" },
  { name: "green", className: "bg-green", hex: "#5fbf7a" },
  { name: "red", className: "bg-red", hex: "#e06666" },
];

export function PaletteSwatch() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
      {TOKENS.map((t) => (
        <div key={t.name} className="flex flex-col items-center gap-2">
          <div
            className={`h-12 w-12 rounded-lg border border-line ${t.className}`}
            title={t.hex}
          />
          <span className="text-[11px] text-muted">{t.name}</span>
        </div>
      ))}
    </div>
  );
}
