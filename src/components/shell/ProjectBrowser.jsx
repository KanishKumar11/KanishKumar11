"use client";
import React, { useState } from "react";
import { ProjectCard } from "./ui";

const FILTERS = [
  ["all", "All"], ["web-applications", "Web apps"], ["mobile-apps", "Mobile"], ["ai-ml", "AI"],
  ["custom-websites", "Custom sites"], ["wordpress-sites", "WordPress"], ["personal", "Personal"],
];

export default function ProjectBrowser({ projects }) {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.category === filter);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-full px-4 py-1.5 text-sm md:py-2.5 ${filter === id ? "bg-ide-button text-ide-onAccent" : "bg-ide-card text-ide-text hover:bg-ide-hover"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status" className="mb-5 text-sm text-ide-muted">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-1">
        {shown.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </>
  );
}
