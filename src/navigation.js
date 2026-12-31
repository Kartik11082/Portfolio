// Native anchors handle jumps and history. Scrolling only updates the navigation.
export function initNavigation() {
  const links = [...document.querySelectorAll(".nav-links a")];
  const targets = links.map((link) => document.querySelector(link.hash));
  const header = document.querySelector(".site-nav");
  const menu = header.querySelector(".menu-toggle");
  const phone = window.matchMedia("(max-width: 40rem)");

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  }

  function syncMenu() {
    menu.hidden = !phone.matches;
    setMenu(false);
  }

  syncMenu();
  phone.addEventListener("change", syncMenu);
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", (event) => {
    if (event.target !== menu && menu.getAttribute("aria-expanded") === "true") setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });

  let current;

  function update() {
    // Use the top of the reading area, just below the sticky header on phones.
    const top = getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
    const line = top + Math.min(96, window.innerHeight * 0.18);
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let index = targets.findLastIndex((target) => target.getBoundingClientRect().top <= line);
    if (atEnd) {
      // On tall screens Education and Skills can share the same scroll position.
      const selected = targets.findIndex(
        (target) => target.matches(":target") && target.getBoundingClientRect().top >= top,
      );
      index = selected === -1 ? links.length - 1 : selected;
    }
    const link = links[Math.max(index, 0)];
    // On narrow screens only the main section links are in the sticky bar.
    const next = top ? link.closest("li").querySelector("a") : link;
    if (next === current) return;

    current?.removeAttribute("aria-current");
    next.setAttribute("aria-current", "location");
    current = next;
  }

  update();
  window.addEventListener("hashchange", update);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("pageshow", update);
  document.fonts.ready.then(update);
}
