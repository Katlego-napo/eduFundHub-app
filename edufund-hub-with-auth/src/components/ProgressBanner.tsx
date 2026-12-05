"use client";

import { useEffect, useState } from "react";
import { TrendingUp, X } from "lucide-react";

export const PROGRESS_SEEN_KEY = "edufund_progress_seen";

// Remembers (in this browser) that the learner has opened their dashboard or
// dismissed the banner, so the hint stops showing.
export function markProgressSeen() {
  try {
    localStorage.setItem(PROGRESS_SEEN_KEY, "1");
  } catch {
    // storage unavailable: the banner may show again, which is harmless
  }
}

export default function ProgressBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(PROGRESS_SEEN_KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="mb-4 flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3">
      <TrendingUp size={20} className="shrink-0 text-primary" />
      <p className="min-w-0 flex-1 text-sm text-foreground">
        <strong>Your quiz scores are tracked.</strong>{" "}
        <a
          href="/dashboard"
          onClick={markProgressSeen}
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          See your progress
        </a>{" "}
        to find your weak topics and completed quizzes.
      </p>
      <button
        onClick={() => {
          markProgressSeen();
          setVisible(false);
        }}
        aria-label="Dismiss"
        className="shrink-0 rounded-full p-1.5 text-muted transition-colors hover:bg-foreground/5"
      >
        <X size={16} />
      </button>
    </div>
  );
}
