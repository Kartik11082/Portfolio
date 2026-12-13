// The dot grids: .hero-grid behind the Intro and .page-grid in the side margins of the other
// tabs. CSS alone draws plain grey dots; this script replaces them with one element per dot,
// colours bands of them by kind of work (like an activity chart), and makes the dots near the
// mouse grow and brighten. The pointer response is skipped for touch input and when the OS
// asks for reduced motion.

const KINDS = ["kind-data", "kind-data", "kind-api", "kind-ai"];
const GREY_OPACITY = 0.6;
const REACH = 140; // px from the pointer that a dot still responds

export function initDotGrids() {
  const heroGrid = document.querySelector(".hero-grid");
  if (heroGrid) initDotGrid(heroGrid, heroGrid.closest(".hero"));
  const pageGrid = document.querySelector(".page-grid");
  if (pageGrid) initDotGrid(pageGrid, document.documentElement);
}

// grid: the .dot-grid element. area: where pointer movement is followed.
function initDotGrid(grid, area) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  let cell = 0; // spacing in px, from --cell in styles.css
  let cols = 0;
  let rows = 0;
  let dots = []; // { el, col, row, base }

  // Builds one dot per cell. Runs again only when the number of columns or rows changes,
  // which also covers a grid going from hidden (zero size) to shown when the tab changes.
  function build() {
    cell = parseFloat(getComputedStyle(grid).getPropertyValue("--cell"));
    const newCols = Math.floor(grid.clientWidth / cell);
    const newRows = Math.floor(grid.clientHeight / cell);
    if (newCols === cols && newRows === rows) return;
    cols = newCols;
    rows = newRows;

    dots = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const el = document.createElement("span");
        // Two overlapping waves give smooth bands of "activity"
        const wave = (Math.sin(col / 3.1 + row / 5) + Math.cos(row / 2.7 - col / 6)) / 2;
        let base = GREY_OPACITY;
        if (wave > 0.35) {
          el.className = KINDS[(col * 7 + row * 3) % KINDS.length];
          base = 0.25 + (wave - 0.35) * 1.1;
          el.style.setProperty("--o", base.toFixed(2));
        }
        dots.push({ el, col, row, base });
      }
    }
    grid.replaceChildren(...dots.map((d) => d.el));
    grid.classList.add("is-live");
  }

  // Grows and brightens dots near (x, y), measured from the grid's top-left corner.
  // A dot's centre comes from its column and row, so nothing is measured per dot.
  function glow(x, y) {
    const left = (grid.clientWidth - cols * cell) / 2;
    const top = (grid.clientHeight - rows * cell) / 2;
    for (const dot of dots) {
      const cx = left + (dot.col + 0.5) * cell;
      const cy = top + (dot.row + 0.5) * cell;
      const near = Math.max(0, 1 - Math.hypot(cx - x, cy - y) / REACH);
      if (near === 0 && !dot.lit) continue;
      dot.lit = near > 0;
      dot.el.style.setProperty("--s", (1 + near * 0.9).toFixed(2));
      dot.el.style.setProperty("--o", Math.min(1, dot.base + near).toFixed(2));
    }
  }

  new ResizeObserver(build).observe(grid);

  let frame = 0;
  area.addEventListener("pointermove", (event) => {
    if (calm.matches || event.pointerType !== "mouse" || !dots.length) return;
    const box = grid.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => glow(x, y));
  });
  area.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    glow(-REACH, -REACH);
  });
}
