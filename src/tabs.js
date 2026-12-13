// Shows one panel (Intro, Experience, Projects or Skills) at a time, picked by the URL hash.
// The nav links stay ordinary #links, so deep links, Back/Forward and "copy link" all work.
// Every panel is in the HTML: without JavaScript the page is one long scroll, and bots,
// ATS parsers and AI screeners still read everything.
//
// Projects is split once more into category sub-panels ([data-subpanel]: Data engineering,
// AI, Machine learning), switched the same way by its own category bar.

export function initTabs() {
  const panels = [...document.querySelectorAll("[data-panel]")];
  if (!panels.length) return;
  const navLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];

  // Which element the hash points at, and the panel that contains it.
  // No hash means the first panel (Intro). A hash outside every panel (#main)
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

  // Shows one sub-panel of a panel that has them, and returns it (or null if it has none).
  // The hash target's own sub-panel wins (#projects-ai, or #project-3lc inside ML). Otherwise
  // the sub-panel already showing stays, so going back to the Projects tab keeps the category.
  // On first load nothing is hidden yet, so that falls through to the first one.
  function activateSub(panel, target) {
    const subs = [...panel.querySelectorAll("[data-subpanel]")];
    if (!subs.length) return null;
    const sub = target?.closest("[data-subpanel]") ?? subs.find((s) => !s.hidden) ?? subs[0];
    for (const s of subs) s.hidden = s !== sub;
    for (const link of panel.querySelectorAll("nav a[href^='#']")) {
      if (link.hash === `#${sub.id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    return sub;
  }

  // Lets focus move to a panel or sub-panel
  for (const el of document.querySelectorAll("[data-panel], [data-subpanel]")) el.tabIndex = -1;

  const initial = resolve();
  const initialPanel = initial.panel ?? panels[0];
  activate(initialPanel);
  const initialSub = activateSub(initialPanel, initial.target);
  // Hiding panels moves content up, so a deep link to one project (#project-3lc) needs
  // scrolling again once only its panel and category are showing.
  if (initial.target && initial.target !== initialPanel && initial.target !== initialSub) {
    initial.target.scrollIntoView();
  }

  window.addEventListener("hashchange", () => {
    const { target, panel } = resolve();
    if (!panel) return;
    activate(panel);
    const sub = activateSub(panel, target);
    if (target && target !== panel && target !== sub) {
      // A link to something inside a panel, such as #education: show it in place.
      target.scrollIntoView();
    } else {
      // Switching tabs or categories: start at the top and move keyboard and screen-reader
      // focus to what just appeared, so the next Tab press goes into its content.
      window.scrollTo(0, 0);
      (target === sub && sub ? sub : panel).focus({ preventScroll: true });
    }
  });
}
