// Shows one panel (Intro, Experience, Projects or Skills) at a time, picked by the URL hash.
// The nav links stay ordinary #links, so deep links, Back/Forward and "copy link" all work.
// Every panel is in the HTML: without JavaScript the page is one long scroll, and bots,
// ATS parsers and AI screeners still read everything.

export function initTabs() {
  const panels = [...document.querySelectorAll("[data-panel]")];
  if (!panels.length) return;
  const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];

  // Which element the hash points at, and the panel that contains it.
  // No hash means the first panel (Intro). A hash outside every panel (#contact, #main)
  // gives panel = null, and the current panel stays as it is.
  function resolve() {
    if (!location.hash) return { target: null, panel: panels[0] };
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    return { target, panel: target ? target.closest("[data-panel]") : panels[0] };
  }

  function activate(panel) {
    for (const p of panels) p.hidden = p !== panel;
    for (const link of navLinks) {
      if (link.hash === `#${panel.id}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }

  for (const panel of panels) panel.tabIndex = -1; // lets focus move to a panel

  const initial = resolve();
  activate(initial.panel ?? panels[0]);
  // Opening a link like /#projects: the browser would scroll to the panel's heading, which
  // on phones (where the nav isn't sticky) pushes the tab links off screen. Start at the top.
  // The browser does that jump after this script runs, so undo it once the page has loaded.
  if (initial.target && initial.target === initial.panel) {
    window.addEventListener("load", () => window.scrollTo(0, 0), { once: true });
  }

  window.addEventListener("hashchange", () => {
    const { target, panel } = resolve();
    if (!panel) return;
    activate(panel);
    if (target && target !== panel) {
      // A link to something inside a panel, such as #education: show it in place.
      target.scrollIntoView();
    } else {
      // Switching tabs: start at the top and move keyboard and screen-reader focus to the
      // new panel, so the next Tab press goes into its content.
      window.scrollTo(0, 0);
      panel.focus({ preventScroll: true });
    }
  });
}
