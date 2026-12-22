const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-site-nav]");

if (menuButton && mobileMenu) {
  const closeMenu = ({ returnFocus = false } = {}) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", menuButton.dataset.openLabel);
    mobileMenu.dataset.open = "false";
    mobileMenu.hidden = true;
    if (returnFocus) menuButton.focus();
  };
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel);
    mobileMenu.dataset.open = String(open);
    mobileMenu.hidden = !open;
  });
  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu({ returnFocus: true });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
}

const flowField = document.getElementById?.("flowField");
if (flowField) {
  const updateFlow = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    window.__flowP = progress;
    flowField.style.transform = `translate3d(0,${-progress * (flowField.offsetHeight - window.innerHeight)}px,0)`;
  };
  window.addEventListener("scroll", updateFlow, { passive: true });
  window.addEventListener("resize", updateFlow, { passive: true });
  updateFlow();
}

const hero = document.getElementById?.("top");
const aura = document.getElementById?.("heroAura");
if (hero && aura && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    aura.style.transform = `translate3d(${x * 28}px,${y * 24}px,0) scale(1.03)`;
  }, { passive: true });
}

(() => {
  const canvas = document.getElementById?.("heroDotWave");
  const context = canvas?.getContext?.("2d");
  if (!canvas || !context) return;

  const root = document.documentElement;
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let columns = 0;
  let rows = 0;
  let raf = 0;
  const levelCount = 6;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = root.clientWidth;
    height = root.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = width < 640 ? 9 : 11;
    columns = Math.ceil(width / gap) + 4;
    rows = Math.ceil(height / 6) + 4;
  };

  // The reference uses a layered, domain-warped sine height field. Preserve its geometry.
  const heightField = (x, y, time) => {
    const u = x * 0.0042;
    const v = y * 0.0042;
    const a = Math.sin(u * 1.6 + time * 0.30 + Math.sin(v * 2.2 - time * 0.22));
    const b = Math.sin(v * 1.4 - time * 0.20 + Math.sin(u * 2.4 + time * 0.17));
    const c = Math.sin((u + v) * 2.6 + time * 0.12) * 0.35;
    return a + b + c;
  };

  const draw = (milliseconds) => {
    const time = milliseconds * 0.001 + (window.__flowP || 0) * 9;
    context.clearRect(0, 0, width, height);
    const buckets = Array.from({ length: levelCount }, () => []);
    const gapX = width / (columns - 4);
    const gapY = height / (rows - 4);
    const amplitude = Math.min(width, 1200) * 0.045;
    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < rows; row += 1) {
        const baseX = (column - 2) * gapX;
        const baseY = (row - 2) * gapY;
        const epsilon = 14;
        const height0 = heightField(baseX, baseY, time);
        const heightX = heightField(baseX + epsilon, baseY, time);
        const heightY = heightField(baseX, baseY + epsilon, time);
        const slope = Math.abs(heightX - height0) + Math.abs(heightY - height0);
        const x = baseX + height0 * amplitude;
        const y = baseY + (heightY - height0) * amplitude * 1.4;
        const brightness = 0.16 + Math.pow(Math.min(slope * 3.2, 1), 1.6) * 0.84;
        const level = Math.min(levelCount - 1, (brightness * levelCount) | 0);
        buckets[level].push(x, y);
      }
    }
    context.fillStyle = "#E5E4E2";
    for (let level = 0; level < levelCount; level += 1) {
      const points = buckets[level];
      if (!points.length) continue;
      context.globalAlpha = 0.14 + (level / (levelCount - 1)) * 0.86;
      const radius = 0.55 + (level / (levelCount - 1)) * 0.65;
      context.beginPath();
      for (let point = 0; point < points.length; point += 2) {
        context.moveTo(points[point] + radius, points[point + 1]);
        context.arc(points[point], points[point + 1], radius, 0, 6.2832);
      }
      context.fill();
    }
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-atop";
    const tint = context.createLinearGradient(width, 0, 0, height);
    tint.addColorStop(0, "rgba(0,160,180,.78)");
    tint.addColorStop(0.5, "rgba(229,228,226,.10)");
    tint.addColorStop(1, "rgba(210,82,22,.78)");
    context.fillStyle = tint;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "source-over";
  };

  const animate = (milliseconds) => {
    raf = 0;
    if (document.hidden || motionPreference.matches) return;
    draw(milliseconds);
    raf = window.requestAnimationFrame(animate);
  };
  const stop = () => {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  };
  const start = () => {
    if (!raf && !document.hidden && !motionPreference.matches) raf = window.requestAnimationFrame(animate);
  };
  const renderStatic = () => draw(8000);

  resize();
  renderStatic();
  window.addEventListener("resize", () => {
    resize();
    renderStatic();
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
  motionPreference.addEventListener?.("change", () => {
    stop();
    renderStatic();
    start();
  });
  start();
})();
