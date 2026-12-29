"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function CommandPalette({ open, onClose, commands }) {
  const router = useRouter();
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const inName = (c) => words.every((w) => c.label.toLowerCase().includes(w));
  const results = commands
    .filter((c) => {
      const text = `${c.label} ${c.note} ${c.keywords || ""}`.toLowerCase();
      return words.every((w) => text.includes(w));
    })
    // Matches in the name come before matches in the details
    .sort((a, b) => inName(b) - inName(a))
    .slice(0, 12);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) { setQuery(""); setIndex(0); dialog.showModal(); }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (command) => {
    if (!command) return;
    onClose();
    if (command.run) command.run();
    else if (command.href.startsWith("/")) router.push(command.href);
    else window.open(command.href, "_blank", "noopener,noreferrer");
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => (results.length ? (i + 1) % results.length : 0)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0)); }
    if (e.key === "Enter") { e.preventDefault(); run(results[index]); }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search pages, projects and actions"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="mx-auto mb-0 mt-16 w-[36rem] max-w-[92vw] island overflow-hidden p-0 text-ide-text backdrop:bg-black/40"
    >
      <div className="p-2">
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-activedescendant={results[index] ? `palette-${index}` : undefined}
          aria-label="Search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
          onKeyDown={onKeyDown}
          placeholder="Search pages, projects and actions"
          className="w-full rounded-lg border border-ide-control bg-ide-input px-3 py-2.5 text-base text-ide-strong placeholder:text-ide-muted focus:outline-none"
        />
      </div>
      <ul ref={listRef} id="palette-results" role="listbox" aria-label="Results" className="custom-scrollbar max-h-[50vh] overflow-y-auto pb-2">
        {results.map((c, i) => (
          <li
            key={c.label}
            id={`palette-${i}`}
            role="option"
            aria-selected={i === index}
            onMouseMove={() => setIndex(i)}
            onClick={() => run(c)}
            className={`flex cursor-pointer items-center justify-between gap-4 px-4 py-2 text-sm ${i === index ? "bg-ide-selected text-ide-strong" : ""}`}
          >
            <span className="truncate">{c.label}</span>
            <span className="shrink-0 font-code text-xs text-ide-muted">{c.note}</span>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p role="status" className="px-4 pb-4 text-sm text-ide-muted">Nothing matches "{query}".</p>}
    </dialog>
  );
}
