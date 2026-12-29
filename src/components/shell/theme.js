// Each theme is a time of day: light in public/light, colours in globals.css
export const THEMES = [
  { id: "day", name: "Day" },
  { id: "evening", name: "Evening" },
  { id: "night", name: "Night" },
];

// "auto" follows the time of day in Amritsar until a visitor picks a theme
export const AUTO = "auto";

// Self-contained because it also runs inside the inline script below. India is UTC+5:30 all year.
function themeForNow() {
  const hour = (Date.now() / 36e5 + 5.5) % 24;
  if (hour < 6 || hour >= 20) return "night";
  return hour < 16 ? "day" : "evening";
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
  // Fade from one time of day to the next where the browser can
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
