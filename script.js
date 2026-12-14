(() => {
  const ids = ["home", "about", "news"];
  const pages = ids.map(id => document.getElementById(id));
  let wheelLock = false;

  function goTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => goTo(button.dataset.go));
  });

  // Scroll wheel / trackpad: one deliberate gesture advances one full-screen panel.
  window.addEventListener("wheel", event => {
    if (window.innerWidth <= 800) return; // allow natural mobile/tablet scrolling
    if (wheelLock || Math.abs(event.deltaY) < 18) return;
    const current = pages.reduce((best, page, index) => {
      const distance = Math.abs(page.getBoundingClientRect().top);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity }).index;
    const next = Math.max(0, Math.min(ids.length - 1, current + (event.deltaY > 0 ? 1 : -1)));
    if (next !== current) {
      event.preventDefault();
      goTo(ids[next]);
      wheelLock = true;
      window.setTimeout(() => { wheelLock = false; }, 850);
    }
  }, { passive: false });

  // Do not auto-navigate when the pointer passes over the Home artwork.
  // The Home page advances through the explicit scroll cue (click), wheel,
  // header navigation, or keyboard/touch scrolling instead.

  // Keep navigation hash and active section in sync when the visitor scrolls manually.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
        document.querySelectorAll(".site-header nav a").forEach(link => {
          link.classList.toggle("active", link.dataset.nav === entry.target.id);
        });
      }
    });
  }, { threshold: [0.55, 0.75] });
  pages.forEach(page => observer.observe(page));
})();
