"use client";

import { useState } from "react";
import { models, powertrains, type Powertrain } from "@/lib/models";
import ModelCard from "./ModelCard";

export default function ModelsGrid() {
  const [filter, setFilter] = useState<Powertrain | "All">("All");
  const list = filter === "All" ? models : models.filter((m) => m.powertrain === filter);
  const tabs: (Powertrain | "All")[] = ["All", ...powertrains];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 md:mb-10" role="tablist" aria-label="Filter by powertrain">
        {tabs.map((t) => {
          const count = t === "All" ? models.length : models.filter((m) => m.powertrain === t).length;
          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              role="tab"
              aria-selected={filter === t}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition sm:px-5 sm:py-2.5 sm:text-sm ${
                filter === t ? "bg-ink text-white" : "bg-white text-ink/70 ring-1 ring-line hover:text-ink hover:ring-ink/30"
              }`}
            >
              {t} <span className="ml-1 opacity-50">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m, i) => (
          <ModelCard key={m.slug} model={m} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}
