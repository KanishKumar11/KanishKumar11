"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { featuredWork, profile, stack } from "@/data/site";
import { AUTO, THEMES } from "./theme";

const HELP = [
  ["work", "products I've led"],
  ["open <page>", "go to about, projects, clients, contact or a project"],
  ["stack", "what I build with"],
  ["theme <name>", [AUTO, ...THEMES.map((t) => t.id)].join(", ")],
  ["hire", "book a call"],
  ["clear", "empty the terminal"],
];

export default function Terminal({ projects, onClose, onTheme }) {
  const router = useRouter();
  const [lines, setLines] = useState([{ text: "Type help to see what this can do." }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => { inputRef.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { logRef.current.scrollTop = logRef.current.scrollHeight; }, [lines]);

  const execute = (raw) => {
    const [name, ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    switch (name.toLowerCase()) {
      case "": return [];
      case "help": return HELP.map(([c, d]) => ({ text: `${c.padEnd(14)} ${d}` }));
      case "work": return featuredWork.map((w) => ({ text: `${w.name.padEnd(14)} ${w.live}`, color: "text-ide-mint" }));
      case "stack": return [{ text: stack.join(", ") }];
      case "whoami": return [{ text: "A visitor with good taste in portfolios." }];
      case "sudo": return [{ text: "Nice try. Type hire instead.", color: "text-ide-coral" }];
      case "hire": router.push("/book-a-call"); return [{ text: "Opening the calendar.", color: "text-ide-mint" }];
      case "contact": router.push("/contact"); return [{ text: "Opening the contact page.", color: "text-ide-mint" }];
      case "theme": {
        if (arg === AUTO) { onTheme(AUTO); return [{ text: "Theme now follows the time in Amritsar.", color: "text-ide-mint" }]; }
        const theme = THEMES.find((t) => t.id === arg.replace(/\s+/g, "-") || t.name.toLowerCase() === arg);
        if (!theme) return [{ text: `Themes: ${[AUTO, ...THEMES.map((t) => t.id)].join(", ")}`, color: "text-ide-amber" }];
        onTheme(theme.id);
        return [{ text: `Theme set to ${theme.name}.`, color: "text-ide-mint" }];
      }
      case "open": {
        const pages = { home: "/", about: "/about", projects: "/projects", clients: "/clients", contact: "/contact" };
        const project = arg && projects.find((p) => p.slug.includes(arg.replace(/\s+/g, "-")));
        const live = featuredWork.find((w) => w.name.toLowerCase() === arg);
        if (live) { window.open(live.live, "_blank", "noopener,noreferrer"); return [{ text: `Opening ${live.live}`, color: "text-ide-mint" }]; }
        const path = pages[arg] || (project && `/projects/${project.slug}`);
        if (!path) return [{ text: arg ? `Nothing here called "${arg}". Try open projects.` : "Open what? Try open projects.", color: "text-ide-coral" }];
        router.push(path);
        return [{ text: `Opening ${path}`, color: "text-ide-mint" }];
      }
      default: return [{ text: `${name} isn't a command here. Type help to see the list.`, color: "text-ide-coral" }];
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === "clear") setLines([]);
    else setLines([...lines, { text: input, prompt: true }, ...execute(input)]);
    const next = input.trim() ? [...history, input] : history;
    setHistory(next);
    setCursor(next.length);
    setInput("");
  };

  const recall = (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const at = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)));
    setCursor(at);
    setInput(history[at] || "");
  };

  return (
    <section aria-label="Terminal" className="island h-56 shrink-0 overflow-hidden md:hidden">
      <div className="flex h-9 items-center justify-between px-4">
        <h2 className="py-1.5 text-xs font-medium text-ide-strong">Terminal</h2>
        <button type="button" aria-label="Close terminal" onClick={onClose} className="rounded p-1 text-ide-muted hover:bg-ide-hover hover:text-ide-strong"><X size={15} /></button>
      </div>
      <div ref={logRef} onClick={() => inputRef.current?.focus()} className="custom-scrollbar h-[calc(100%-36px)] overflow-y-auto px-4 pb-3 font-code text-[13px] leading-6">
        <div role="log">
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap ${l.color || ""}`}>
              {l.prompt && <span className="text-ide-coral">kanish ~ </span>}{l.text}
            </p>
          ))}
        </div>
        <form onSubmit={submit} className="flex">
          <label htmlFor="terminal-input" className="whitespace-pre text-ide-coral">kanish ~ </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={recall}
            aria-label={`Terminal command for ${profile.name}'s site`}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-ide-strong caret-ide-amber outline-none focus-visible:outline-none"
          />
        </form>
      </div>
    </section>
  );
}
