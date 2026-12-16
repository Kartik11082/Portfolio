import { initAnalytics } from "./analytics.js";
import { initNavigation } from "./navigation.js";
import { initDotGrid } from "./dot-grid.js";

initAnalytics();
initNavigation();
initDotGrid();

const toggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

function updateTheme() {
  const dark = root.dataset.theme !== "light";
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue("--paper")
    .trim();
}

updateTheme();
toggle.hidden = false;
toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  updateTheme();
  try {
    localStorage.setItem("portfolio-theme", root.dataset.theme);
  } catch {
    // The switch still works for this visit.
  }
});
