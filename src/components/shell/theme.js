// Each theme pairs a landscape in public/scenes with colours in globals.css
export const THEMES = [
  { id: "dusk", name: "Dusk" },
  { id: "aurora", name: "Aurora" },
  { id: "monsoon", name: "Monsoon" },
  { id: "dawn", name: "Dawn" },
];

export const DEFAULT_THEME = THEMES[0].id;

export function readTheme() {
  return document.documentElement.dataset.theme || DEFAULT_THEME;
}

export function applyTheme(id) {
  const apply = () => { document.documentElement.dataset.theme = id; };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Fade from one landscape to the next where the browser can
  if (document.startViewTransition && !still) document.startViewTransition(apply);
  else apply();
  try { localStorage.setItem("theme", id); } catch {}
}

// Runs before first paint so a saved theme doesn't flash
export const themeScript = `try{var t=localStorage.getItem("theme");if(${JSON.stringify(THEMES.map((t) => t.id))}.includes(t))document.documentElement.dataset.theme=t}catch(e){}`;
