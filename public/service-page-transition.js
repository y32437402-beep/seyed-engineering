(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let leaving = false;
  let startY = 0;

  const overlay = document.createElement("div");
  overlay.className = "seyed-transition";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = '<div class="seyed-transition-inner"><img src="/seyed-profile.svg" alt=""><span>SEYED</span></div>';
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(overlay));

  function goHome(target = "/") {
    if (leaving) return;
    leaving = true;
    if (!document.body.contains(overlay)) document.body.appendChild(overlay);
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.assign(target);
    }, reducedMotion ? 800 : 2400);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || link.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin && url.pathname === "/" ) {
      event.preventDefault();
      goHome(url.pathname + url.search + url.hash);
    }
  });

  window.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) > 2) goHome("/");
  }, { passive: true });

  window.addEventListener("touchstart", (event) => {
    if (event.touches.length) startY = event.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchmove", (event) => {
    if (event.touches.length && Math.abs(event.touches[0].clientY - startY) > 8) goHome("/");
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 12) goHome("/");
  }, { passive: true });

  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(event.key)) {
      if (event.key === " " && /INPUT|TEXTAREA|BUTTON/.test(document.activeElement?.tagName || "")) return;
      goHome("/");
    }
  });
})();