// Filters the project list by role (?role=data-engineering etc.).
// Without JavaScript every project stays visible, so bots and ATS see the full list.

const ROLE_LABELS = {
  "data-engineering": "data engineering",
  backend: "backend engineering",
  "applied-data-science": "applied data science",
};

export function initRoleFilter() {
  const section = document.getElementById("projects");
  if (!section) return;

  const heading = section.querySelector("h2");
  const status = section.querySelector(".filter-status");
  const clear = section.querySelector(".filter-clear");
  const items = [...section.querySelectorAll("[data-roles]")];
  const moreTitle = section.querySelector(".more-title");
  const moreItems = [...section.querySelectorAll(".more-list [data-roles]")];

  function apply(role) {
    const label = ROLE_LABELS[role];
    let shown = 0;
    for (const item of items) {
      const match = !label || item.dataset.roles.split(" ").includes(role);
      item.hidden = !match;
      if (match) shown += 1;
    }
    if (moreTitle) moreTitle.hidden = moreItems.every((item) => item.hidden);
    status.textContent = label
      ? `Showing ${shown} ${shown === 1 ? "project" : "projects"} for ${label}.`
      : "";
    clear.hidden = !label;
  }

  function setUrl(role) {
    const url = new URL(window.location.href);
    if (role) url.searchParams.set("role", role);
    else url.searchParams.delete("role");
    url.hash = "projects";
    history.replaceState(null, "", url);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-role-filter]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const role = link.dataset.roleFilter;
    apply(role);
    setUrl(role);
    section.scrollIntoView();
    heading.focus({ preventScroll: true });
  });

  clear.addEventListener("click", () => {
    apply(null);
    setUrl(null);
    heading.focus();
  });

  apply(new URLSearchParams(window.location.search).get("role"));
}
