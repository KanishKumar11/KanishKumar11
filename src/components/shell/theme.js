// Each theme pairs a landscape in public/scenes with colours in globals.css
export const THEMES = [
  { id: "dusk", name: "Dusk" },
  { id: "aurora", name: "Aurora" },
  { id: "monsoon", name: "Monsoon" },
  { id: "dawn", name: "Dawn" },
];

// "auto" follows the time of day in Amritsar until a visitor picks a theme
export const AUTO = "auto";

// Self-contained because it also runs inside the inline script below. India is UTC+5:30 all year.
function themeForNow() {
  const hour = (Date.now() / 36e5 + 5.5) % 24;
  if (hour < 4 || hour >= 20) return "aurora";
  if (hour < 6) return "monsoon";
  return hour < 16 ? "dawn" : "dusk";
}

export function readTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (THEMES.some((t) => t.id === saved)) return saved;
  } catch {}
  return AUTO;
}

function show(id) {
  if (document.documentElement.dataset.theme === id) return;
  const apply = () => { document.documentElement.dataset.theme = id; };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Fade from one landscape to the next where the browser can
  if (document.startViewTransition && !still) document.startViewTransition(apply).ready.catch(() => {}); // a newer change can skip it
  else apply();
}

export function applyTheme(choice) {
  show(choice === AUTO ? themeForNow() : choice);
  try {
    if (choice === AUTO) localStorage.removeItem("theme");
    else localStorage.setItem("theme", choice);
  } catch {}
}

// Runs before first paint: sets the theme without a flash, and marks the first page of a visit
export const themeScript = `(function(d){var f=${themeForNow};var t;try{t=localStorage.getItem("theme");if(!sessionStorage.getItem("visited")){sessionStorage.setItem("visited","1");d.intro=""}}catch(e){}d.theme=${JSON.stringify(THEMES.map((t) => t.id))}.includes(t)?t:f()})(document.documentElement.dataset)`;
