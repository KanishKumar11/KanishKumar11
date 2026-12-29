"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Boxes, CalendarDays, Files, Folder as FolderIcon, FolderOpen, GitBranch,
  Github, Menu, Palette, Search, SquareTerminal, X,
} from "lucide-react";
import { profile, stack, timeline } from "@/data/site";
import { files, serviceFiles, fileForPath } from "./routes";
import CommandPalette from "./CommandPalette";
import FileIcon from "./FileIcon";
import Logo from "./Logo";
import Terminal from "./Terminal";
import { applyTheme, DEFAULT_THEME, readTheme, THEMES } from "./theme";

const TABS_KEY = "openTabs";
const MAX_TABS = 8;

const PANELS = [
  { id: "explorer", label: "Explorer", icon: Files },
  { id: "search", label: "Search", icon: Search },
  { id: "history", label: "Career history", icon: GitBranch },
  { id: "stack", label: "Tech stack", icon: Boxes },
  { id: "themes", label: "Themes", icon: Palette },
];

function FileLink({ file, active, onNavigate, depth = 0 }) {
  return (
    <li>
      <Link
        href={file.path}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        style={{ paddingLeft: 24 + depth * 14 }}
        className={`flex items-center gap-2 py-1.5 pr-3 text-[13px] border-l-2 md:py-2.5 ${active
          ? "bg-ide-selected text-ide-strong border-ide-accent"
          : "text-ide-muted border-transparent hover:bg-ide-hover hover:text-ide-strong"}`}
      >
        <FileIcon name={file.name} />
        <span className="truncate">{file.name}</span>
      </Link>
    </li>
  );
}

function Folder({ name, items, pathname, onNavigate, defaultOpen }) {
  const hasActive = items.some((f) => f.path === pathname);
  const [open, setOpen] = useState(defaultOpen || hasActive);
  useEffect(() => { if (hasActive) setOpen(true); }, [hasActive]);
  const Icon = open ? FolderOpen : FolderIcon;
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 py-1.5 pl-[26px] pr-3 text-[13px] text-ide-text hover:bg-ide-hover md:py-2.5"
      >
        <Icon size={15} className="shrink-0 text-ide-amber" aria-hidden="true" /> {name}
      </button>
      {open && (
        <ul>
          {items.map((f) => (
            <FileLink key={f.path} file={f} depth={1} active={f.path === pathname} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

function ExplorerPanel({ projects, pathname, onNavigate }) {
  const projectFiles = projects.map((p) => ({ path: `/projects/${p.slug}`, name: `${p.slug}.md` }));
  return (
    <nav aria-label="Pages">
      <ul>
        {files.map((f) => (
          <FileLink key={f.path} file={f} active={f.path === pathname} onNavigate={onNavigate} />
        ))}
        <Folder name="services" items={serviceFiles} pathname={pathname} onNavigate={onNavigate} defaultOpen />
        <Folder name="projects" items={projectFiles} pathname={pathname} onNavigate={onNavigate} />
      </ul>
    </nav>
  );
}

function SearchPanel({ projects, query, setQuery, onNavigate }) {
  const q = query.trim().toLowerCase();
  const results = q
    ? [
        ...[...files, ...serviceFiles].filter((f) => f.label.toLowerCase().includes(q))
          .map((f) => ({ path: f.path, title: f.label, note: f.name })),
        ...projects.filter((p) => `${p.title} ${p.type} ${p.tech.join(" ")}`.toLowerCase().includes(q))
          .map((p) => ({ path: `/projects/${p.slug}`, title: p.title, note: p.tech.join(", ") })),
      ]
    : [];
  return (
    <div className="px-3">
      <label htmlFor="site-search" className="sr-only">Search pages and projects</label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search pages and projects"
        className="w-full bg-ide-input border border-ide-line px-2 py-1.5 text-[13px] text-ide-strong placeholder:text-ide-muted md:py-2.5 md:text-base"
      />
      <p role="status" className="py-2 text-xs text-ide-muted">
        {q ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Try a technology, such as React Native."}
      </p>
      <ul>
        {results.map((r) => (
          <li key={r.path}>
            <Link href={r.path} onClick={onNavigate} className="block px-2 py-1.5 hover:bg-ide-hover">
              <span className="block text-[13px] text-ide-strong">{r.title}</span>
              <span className="block truncate text-xs text-ide-muted">{r.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HistoryPanel() {
  return (
    <div className="px-4">
      <ol className="border-l border-ide-line">
        {timeline.map((t) => (
          <li key={t.period + t.company} className="relative pb-5 pl-4">
            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-ide-accent" />
            <p className="text-[13px] text-ide-strong">{t.role}, {t.company}</p>
            <p className="font-code text-xs text-ide-muted">{t.period}</p>
          </li>
        ))}
      </ol>
      <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[13px] text-ide-accent hover:underline">
        <Github size={14} aria-hidden="true" /> Activity on GitHub
      </a>
    </div>
  );
}

function StackPanel({ projects, onPick }) {
  return (
    <ul>
      {stack.map((name) => {
        const count = projects.filter((p) => p.tech.includes(name)).length;
        return (
          <li key={name}>
            <button
              type="button"
              onClick={() => onPick(name)}
              className="flex w-full items-center justify-between px-4 py-2 text-left text-[13px] text-ide-text hover:bg-ide-hover"
            >
              <span>{name}</span>
              {count > 0 && <span className="text-xs text-ide-muted">{count} project{count === 1 ? "" : "s"}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function ThemesPanel({ theme, onTheme }) {
  return (
    <div role="group" aria-label="Colour theme" className="space-y-2 px-3">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={theme === t.id}
          onClick={() => onTheme(t.id)}
          className={`flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left text-[13px] text-ide-strong ${theme === t.id ? "border-ide-coral bg-ide-selected" : "border-ide-line hover:bg-ide-hover"}`}
        >
          {t.name}
          <span aria-hidden="true" className="flex overflow-hidden rounded border border-ide-control">
            {t.swatch.map((c) => <span key={c} className="h-5 w-4" style={{ background: c }} />)}
          </span>
        </button>
      ))}
    </div>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: profile.timeZone });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{time ? `${time} in Amritsar` : "Amritsar, India"}</span>;
}

export default function Shell({ projects, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [panel, setPanel] = useState("explorer");
  const [panelOpen, setPanelOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [theme, setThemeState] = useState(DEFAULT_THEME);
  const [navigated, setNavigated] = useState(false);
  const [query, setQuery] = useState("");
  const [tabs, setTabs] = useState([pathname]);
  const restored = useRef(false);
  const menuRef = useRef(null);
  const firstPath = useRef(pathname);

  useEffect(() => { setThemeState(readTheme()); }, []);
  useEffect(() => { if (pathname !== firstPath.current) setNavigated(true); }, [pathname]);
  const setTheme = useCallback((id) => { applyTheme(id); setThemeState(id); }, []);

  // Keep the current page in the tab list, and remember tabs for this visit
  useEffect(() => {
    let saved = [];
    if (!restored.current) {
      restored.current = true;
      try { saved = JSON.parse(sessionStorage.getItem(TABS_KEY)) || []; } catch {}
    }
    setTabs((current) => {
      const next = [...new Set([...saved, ...current, pathname])];
      while (next.length > MAX_TABS) next.splice(next[0] === pathname ? 1 : 0, 1);
      return next;
    });
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    try { sessionStorage.setItem(TABS_KEY, JSON.stringify(tabs)); } catch {}
  }, [tabs]);

  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "k" || key === "p") { e.preventDefault(); setMenuOpen(false); setPaletteOpen(true); }
      if (key === "`") { e.preventDefault(); setTerminalOpen((v) => !v); }
      if (key === "b") { e.preventDefault(); setPanelOpen((v) => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const dialog = menuRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  const closeTab = (path) => {
    const index = tabs.indexOf(path);
    const next = tabs.filter((t) => t !== path);
    if (path === pathname) {
      const target = next[Math.max(0, index - 1)] || "/";
      setTabs(next.length ? next : ["/"]);
      router.push(target);
    } else {
      setTabs(next);
    }
  };

  const togglePanel = (id) => {
    if (panel === id && panelOpen) setPanelOpen(false);
    else { setPanel(id); setPanelOpen(true); }
  };

  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const commands = useMemo(() => [
    ...files.map((f) => ({ label: f.label, note: f.name, href: f.path })),
    ...serviceFiles.map((f) => ({ label: f.label, note: "service", href: f.path })),
    ...projects.map((p) => ({ label: p.title, note: "project", href: `/projects/${p.slug}`, keywords: p.tech.join(" ") })),
    ...THEMES.map((t) => ({ label: `Theme: ${t.name}`, note: "theme", run: () => setTheme(t.id) })),
    { label: "Open terminal", note: "Ctrl+`", run: () => setTerminalOpen(true) },
    { label: "Open GitHub", note: "link", href: profile.links.github },
    { label: "Open LinkedIn", note: "link", href: profile.links.linkedin },
    { label: "Open Zlaark", note: "link", href: profile.links.zlaark },
  ], [projects, setTheme]);

  const active = PANELS.find((p) => p.id === panel);

  return (
    <div className="min-h-screen bg-ide-bg text-ide-text">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-ide-button focus:px-4 focus:py-2 focus:text-ide-onAccent">
        Skip to content
      </a>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 hidden h-14 items-center justify-between border-b border-ide-line bg-ide-panel px-4 md:flex">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-ide-strong"><Logo size={30} /> Kanish Kumar</Link>
        <div className="flex items-center gap-1">
          <Link href="/book-a-call" className="rounded bg-ide-button px-3 py-2 text-sm font-medium text-ide-onAccent">Book a call</Link>
          <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)} className="p-3 text-ide-strong">
            <Menu size={20} />
          </button>
        </div>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        onClose={closeMenu}
        onClick={(e) => { if (e.target === e.currentTarget) closeMenu(); }}
        className="m-0 ml-auto h-full max-h-none w-72 max-w-[85vw] bg-ide-panel p-0 text-ide-text backdrop:bg-black/60"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex items-center justify-between py-1 pl-4 pr-2">
            <span className="font-semibold text-ide-strong">Menu</span>
            <button type="button" aria-label="Close menu" onClick={closeMenu} className="p-3 text-ide-strong"><X size={20} /></button>
          </div>
          <button
            type="button"
            onClick={() => { setMenuOpen(false); setPaletteOpen(true); }}
            className="mx-4 mb-3 flex items-center gap-2 border border-ide-line bg-ide-input px-3 py-2.5 text-left text-sm text-ide-muted"
          >
            <Search size={16} aria-hidden="true" /> Search
          </button>
          <ExplorerPanel projects={projects} pathname={pathname} onNavigate={closeMenu} />
          <h2 className="px-4 pb-3 pt-6 text-sm font-semibold text-ide-strong">Theme</h2>
          <div className="pb-8"><ThemesPanel theme={theme} onTheme={setTheme} /></div>
        </div>
      </dialog>

      <div className="flex">
        {/* Activity bar and side panel */}
        <aside className="sticky top-0 flex h-[calc(100vh-24px)] shrink-0 self-start md:hidden">
          <div role="group" aria-label="Side panels" className="flex w-[52px] flex-col bg-ide-bar">
            <Link href="/" aria-label="Home" className="flex h-[52px] items-center justify-center"><Logo size={30} /></Link>
            {PANELS.map(({ id, label, icon: Icon }) => {
              const on = panel === id && panelOpen;
              return (
                <button
                  key={id}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-pressed={on}
                  onClick={() => togglePanel(id)}
                  className={`flex h-12 items-center justify-center border-l-2 ${on ? "border-ide-coral text-ide-coral" : "border-transparent text-ide-muted hover:text-ide-strong"}`}
                >
                  <Icon size={22} strokeWidth={1.5} />
                </button>
              );
            })}
          </div>
          {panelOpen && (
            <div className="custom-scrollbar w-60 overflow-y-auto border-r border-ide-line bg-ide-panel pb-6">
              <h2 className="px-4 py-3 text-xs font-medium text-ide-muted">{active.label}</h2>
              {panel === "explorer" && <ExplorerPanel projects={projects} pathname={pathname} />}
              {panel === "search" && <SearchPanel projects={projects} query={query} setQuery={setQuery} />}
              {panel === "history" && <HistoryPanel />}
              {panel === "themes" && <ThemesPanel theme={theme} onTheme={setTheme} />}
              {panel === "stack" && <StackPanel projects={projects} onPick={(name) => { setQuery(name); setPanel("search"); }} />}
            </div>
          )}
        </aside>

        <div className="min-w-0 flex-1 pb-6 md:pb-0">
          {/* Open tabs */}
          <nav aria-label="Open tabs" className="sticky top-0 z-20 flex h-9 overflow-x-auto bg-ide-panel md:hidden">
            {tabs.map((path) => {
              const file = fileForPath(path);
              const current = path === pathname;
              return (
                <div key={path} className={`group flex shrink-0 items-center border-r border-t-2 border-r-ide-bg ${current ? "border-t-ide-coral bg-ide-bg text-ide-strong" : "border-t-transparent bg-ide-tab text-ide-muted"}`}>
                  <Link href={path} aria-current={current ? "page" : undefined} className="flex items-center gap-2 py-1.5 pl-3 text-[13px]">
                    <FileIcon name={file.name} size={14} />
                    <span className="max-w-[160px] truncate">{file.name}</span>
                  </Link>
                  <button type="button" aria-label={`Close ${file.name}`} onClick={() => closeTab(path)} className="mx-1 rounded p-1 hover:bg-ide-hover hover:text-ide-strong">
                    <X size={13} />
                  </button>
                </div>
              );
            })}
          </nav>
          <main id="content" tabIndex={-1} className="min-h-[calc(100vh-60px)] outline-none">
            <div key={pathname} className={navigated ? "page-enter" : undefined}>{children}</div>
          </main>
          {terminalOpen && <Terminal projects={projects} onClose={() => setTerminalOpen(false)} onTheme={setTheme} />}
        </div>
      </div>

      {/* Status bar */}
      <footer className="fixed inset-x-0 bottom-0 z-30 flex h-6 items-center justify-between bg-ide-status px-3 text-xs text-ide-onAccent md:hidden">
        <div className="flex items-center gap-4">
          <span className="font-semibold">Taking on new projects</span>
          <LocalTime />
        </div>
        <div className="flex items-center gap-4">
          <button type="button" aria-pressed={terminalOpen} onClick={() => setTerminalOpen((v) => !v)} className="flex items-center gap-1 hover:underline">
            <SquareTerminal size={12} aria-hidden="true" /> Terminal
          </button>
          <button type="button" onClick={() => setPaletteOpen(true)} className="hover:underline">Ctrl+K to search</button>
          <Link href="/book-a-call" className="flex items-center gap-1 font-semibold hover:underline">
            <CalendarDays size={12} aria-hidden="true" /> Book a call
          </Link>
        </div>
      </footer>

      <CommandPalette open={paletteOpen} onClose={closePalette} commands={commands} />
    </div>
  );
}
