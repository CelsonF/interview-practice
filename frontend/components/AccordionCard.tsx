"use client";

import { useState, type ReactNode } from "react";

interface AccordionCardProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  defaultOpen?: boolean;
  accentClassName?: string;
  children: ReactNode;
  className?: string;
}

export function AccordionCard({
  title,
  eyebrow,
  defaultOpen = false,
  accentClassName = "",
  children,
  className = "",
}: AccordionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-xl border border-line bg-panel overflow-hidden transition-colors ${accentClassName} ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-4 py-3.5 text-left cursor-pointer"
      >
        {eyebrow !== undefined && (
          <span className="mt-0.5 flex-shrink-0">{eyebrow}</span>
        )}
        <span className="flex-1 text-sm font-bold leading-snug text-paper">
          {title}
        </span>
        <span
          aria-hidden
          className={`mt-0.5 flex-shrink-0 text-xs text-amber transition-transform duration-200 ${open ? "rotate-90" : ""}`}
        >
          ›
        </span>
      </button>
      {open && (
        <div className="border-t border-dashed border-line px-4 pb-4 pt-3">
          {children}
        </div>
      )}
    </div>
  );
}
