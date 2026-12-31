(function () {
  const root = document.documentElement;
  const choices = ["light", "dark"];

  function stored() {
    try {
      const choice = localStorage.getItem("theme");
      return choices.includes(choice) ? choice : "system";
    } catch {
      return "system";
    }
  }

  function save(choice) {
    try {
      if (choice === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", choice);
    } catch {}
  }

  function apply(choice) {
    if (choice === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", choice);
    for (const button of document.querySelectorAll("[data-theme-choice]")) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === choice));
    }
  }

  apply(stored());

  document.addEventListener("DOMContentLoaded", () => {
    const picker = document.querySelector(".theme");
    apply(stored());
    picker.hidden = false;
    picker.addEventListener("click", (event) => {
      const button = event.target.closest("[data-theme-choice]");
      if (!button) return;
      save(button.dataset.themeChoice);
      apply(button.dataset.themeChoice);
    });
  });

  window.addEventListener("storage", () => apply(stored()));
})();
