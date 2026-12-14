(() => {
  const pages = ["home", "about", "news"];
  const screens = new Map(pages.map(id => [id, document.getElementById(id)]));
  const navButtons = [...document.querySelectorAll("[data-page]")];

  function showPage(id, updateHistory = true) {
    if (!screens.has(id)) id = "home";
    for (const [pageId, screen] of screens) {
      const active = pageId === id;
      screen.classList.toggle("is-active", active);
      screen.hidden = !active;
      screen.setAttribute("aria-hidden", String(!active));
    }
    document.querySelectorAll(".top-nav [data-page]").forEach(button => {
      button.setAttribute("aria-selected", String(button.dataset.page === id));
    });
    if (updateHistory) {
      history.pushState({ page: id }, "", id === "home" ? location.pathname : `#${id}`);
    }
  }

  navButtons.forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
  });

  window.addEventListener("popstate", event => {
    const id = event.state?.page || location.hash.slice(1) || "home";
    showPage(id, false);
  });

  const initial = location.hash.slice(1);
  showPage(screens.has(initial) ? initial : "home", false);
})();
