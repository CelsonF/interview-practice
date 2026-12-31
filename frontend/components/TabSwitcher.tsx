"use client";

import { useState, type ReactNode } from "react";

interface TabSwitcherTab {
  id: string;
  label: string;
  hint?: string;
  content: ReactNode;
}

interface TabSwitcherProps {
  tabs: TabSwitcherTab[];
  defaultTabId?: string;
  className?: string;
}

export function TabSwitcher({
  tabs,
  defaultTabId,
  className = "",
}: TabSwitcherProps) {
  const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id);

  const activeTab = tabs.find((t) => t.id === activeId);

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-1.5">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`flex-1 rounded-t-lg border border-line bg-panel px-3.5 py-3 text-sm font-extrabold text-muted transition hover:text-paper ${
                isActive
                  ? "border-b-2 border-amber bg-panel-2 text-amber"
                  : "border-b-2 border-transparent"
              }`}
            >
              {tab.label}
              {tab.hint ? (
                <small
                  className={`block text-[9.5px] font-semibold tracking-wide ${
                    isActive ? "text-amber-d" : "text-muted"
                  }`}
                >
                  {tab.hint}
                </small>
              ) : null}
            </button>
          );
        })}
      </div>
      <div role="tabpanel">{activeTab?.content}</div>
    </div>
  );
}
