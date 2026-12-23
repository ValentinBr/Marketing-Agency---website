export const navigation = {
  id: "navigation",
  initialize() {
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".site-nav");

    if (!menuToggle || !nav) {
      throw new Error("The mobile navigation controls were not found.");
    }

    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      nav.classList.toggle("is-open", !isExpanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    // on wide screens the menu button appears once the header has scrolled away
    const wide = window.matchMedia("(min-width: 861px)");
    const sync = () => {
      const scrolled = window.scrollY > 90;
      if (wide.matches && !scrolled && document.documentElement.classList.contains("is-scrolled")) {
        closeMenu();
      }
      document.documentElement.classList.toggle("is-scrolled", scrolled);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  },
};
