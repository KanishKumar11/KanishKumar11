"use client";
import React, { useState } from "react";

const TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|(\b(?:export|const|true|false|null)\b)|(^#+ .*$)|(^\/\/.*$)/gm;

function highlight(line) {
  const out = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const color = m[2] ? "text-ide-sky" : m[1] ? "text-ide-mint" : m[5] ? "text-ide-muted" : m[4] ? "text-ide-coral" : "text-ide-pink";
    out.push(<span key={m.index} className={color}>{m[1] || m[0]}</span>);
    if (m[2]) out.push(m[2]);
    last = m.index + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

// Readable page first, with the same content available as source
export default function EditorView({ file, source, children }) {
  const [view, setView] = useState("preview");
  return (
    <>
      <div className="flex h-9 items-center justify-between shrink-0 border-b border-ide-line bg-ide-bg px-6 md:hidden">
        <span className="font-code text-xs text-ide-muted">portfolio / {file}</span>
        <div role="group" aria-label="View" className="flex gap-1">
          {["preview", "source"].map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`rounded px-2 py-0.5 text-xs capitalize ${view === v ? "bg-ide-selected text-ide-strong" : "text-ide-muted hover:text-ide-strong"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className={view === "preview" ? "flex flex-1 flex-col" : "hidden"}>{children}</div>
      {view === "source" && (
        <pre className="flex-1 overflow-x-auto bg-ide-bg py-4 font-code text-[13px] leading-6 text-ide-text">
          <code>
            {source.split("\n").map((line, i) => (
              <span key={i} className="flex">
                <span aria-hidden="true" className="w-14 shrink-0 select-none pr-5 text-right text-ide-muted">{i + 1}</span>
                <span className="whitespace-pre-wrap break-words pr-6">{line ? highlight(line) : " "}</span>
              </span>
            ))}
          </code>
        </pre>
      )}
    </>
  );
}
