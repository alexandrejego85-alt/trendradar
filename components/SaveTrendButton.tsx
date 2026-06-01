"use client";

import { useState } from "react";

export function SaveTrendButton() {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved((current) => !current)}
      className="mt-6 w-full rounded-full bg-radar-mint px-5 py-3 text-sm font-bold text-radar-ink transition hover:brightness-110"
    >
      {saved ? "Saved" : "Save trend"}
    </button>
  );
}
