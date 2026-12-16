// Scatter dots once per layout, keeping the reading column clear.
const REACH = 100;
const SPACING = 32;

export function initDotGrid() {
  const grid = document.querySelector(".dot-grid");
  const content = document.querySelector("#experience");
  const dots = [];

  function build() {
    const width = grid.clientWidth;
    const height = grid.clientHeight;
    const margin = (width - content.offsetWidth) / 2;
    dots.length = 0;
    for (let y = 0; y < height; y += SPACING) {
      for (let x = 0; x < margin; x += SPACING) {
        for (const right of [false, true]) {
          // Vary each point independently so the two sides never mirror or tile.
          const offset = x + SPACING * (0.15 + Math.random() * 0.7);
          const cx = right ? width - offset : offset;
          const cy = y + SPACING * (0.15 + Math.random() * 0.7);
          const el = document.createElement("span");
          el.style.left = cx + "px";
          el.style.top = cy + "px";
          el.style.opacity = 0.4 + Math.random() * 0.6;
          dots.push({ el, cx, cy });
        }
      }
    }
    grid.replaceChildren(...dots.map((dot) => dot.el));
  }

  new ResizeObserver(build).observe(grid);

  function glow(x, y) {
    for (const dot of dots) {
      const near = Math.max(0, 1 - Math.hypot(dot.cx - x, dot.cy - y) / REACH);
      if (!near && !dot.lit) continue;
      dot.lit = near > 0;
      dot.el.style.setProperty("--s", 1 + near * 0.35);
    }
  }

  document.documentElement.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") glow(event.clientX, event.clientY);
  });
  document.documentElement.addEventListener("pointerleave", () => glow(-REACH, -REACH));
}
