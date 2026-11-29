// Role filter shared by the Projects and Skills sections (?role=data-engineering etc.).
// The filter buttons start hidden and only appear once this script runs, so without
// JavaScript every project and skill stays visible for bots and ATS parsers.

const ROLE_LABELS = {
  "data-engineering": "data engineering",
  backend: "backend engineering",
  "applied-data-science": "applied data science",
};

export function initRoleFilter() {
  const bars = [...document.querySelectorAll(".role-filter")];
  if (!bars.length) return;

  const buttons = bars.flatMap((bar) => [...bar.querySelectorAll("[data-role-filter]")]);
  const items = [...document.querySelectorAll("#projects [data-roles], #skills [data-roles]")];
  const moreTitle = document.querySelector("#projects .more-title");
  const moreItems = [...document.querySelectorAll("#projects .more-list [data-roles]")];
  const status = document.querySelector(".filter-status");

  function apply(role, announce) {
    const label = ROLE_LABELS[role];
    const active = label ? role : "";
    let projects = 0;
    let skills = 0;
    for (const item of items) {
      const match = !label || item.dataset.roles.split(" ").includes(role);
      item.hidden = !match;
      if (match && item.closest("#projects")) projects += 1;
      if (match && item.closest("#skills")) skills += 1;
    }
    if (moreTitle) moreTitle.hidden = moreItems.every((item) => item.hidden);
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.roleFilter === active));
    }
    if (announce && status) {
      status.textContent = label
        ? `Showing ${projects} projects and ${skills} skill groups for ${label}.`
        : "Showing all projects and skills.";
    }
    return active;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      // Filtering changes the height of the other section, which would shift the page.
      // Keep the clicked button at the same spot on screen instead.
      const root = document.documentElement;
      const before = button.getBoundingClientRect().top;
      root.style.overflowAnchor = "none";
      const role = apply(button.dataset.roleFilter, true);
      window.scrollBy(0, button.getBoundingClientRect().top - before);
      requestAnimationFrame(() => root.style.removeProperty("overflow-anchor"));

      const url = new URL(window.location.href);
      if (role) url.searchParams.set("role", role);
      else url.searchParams.delete("role");
      history.replaceState(null, "", url);
    });
  }

  for (const bar of bars) bar.hidden = false;
  apply(new URLSearchParams(window.location.search).get("role"), false);
}
