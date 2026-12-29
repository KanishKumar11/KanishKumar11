// Colours for each theme live in globals.css under [data-theme]
export const THEMES = [
  { id: "deep-sea", name: "Deep Sea", swatch: ["#0d1b22", "#ff7d68", "#ffc94d", "#62e3b4"] },
  { id: "grape", name: "Grape", swatch: ["#1d1429", "#ff79b8", "#ffb454", "#7fd8ff"] },
  { id: "dark-plus", name: "Dark+", swatch: ["#1e1e1e", "#007acc", "#dcdcaa", "#4ec9b0"] },
  { id: "daylight", name: "Daylight", swatch: ["#fffdf8", "#d8432b", "#b26a00", "#0b7d5a"] },
];

export const DEFAULT_THEME = THEMES[0].id;

export function readTheme() {
  return document.documentElement.dataset.theme || DEFAULT_THEME;
}

export function applyTheme(id) {
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem("theme", id); } catch {}
}

// Runs before first paint so a saved theme doesn't flash
export const themeScript = `try{var t=localStorage.getItem("theme");if(${JSON.stringify(THEMES.map((t) => t.id))}.includes(t))document.documentElement.dataset.theme=t}catch(e){}`;
