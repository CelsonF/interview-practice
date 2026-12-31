"use client";

import { useState } from "react";
import { Toast } from "./Toast";

export function ToastDemo() {
  const [show, setShow] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="rounded-lg border border-line bg-panel px-3.5 py-2 text-xs font-bold text-paper transition hover:border-amber-d"
      >
        {show ? "Hide" : "Trigger"} toast
      </button>
      <span className="text-xs text-muted">
        Session-summary feedback — same primitive the level-up/mark toasts in
        the old prototype used.
      </span>
      <Toast message="+40 XP · Level up!" show={show} />
    </div>
  );
}
