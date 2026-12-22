export const sectionNavigation = {
  id: "section-navigation",
  initialize() {
    const nav = document.querySelector(".site-nav");
    if (!nav) {
      return;
    }

    const targets = [...nav.querySelectorAll('a[href^="#"]')].map((link) => ({
      link,
      section: document.getElementById(link.getAttribute("href").slice(1)),
    })).filter((target) => target.section);

    if (targets.length === 0) {
      return;
    }

    const setCurrentLink = (currentLink) => {
      targets.forEach(({ link }) => {
        if (link === currentLink) {
          link.setAttribute("aria-current", "location");
        } else if (link.getAttribute("aria-current") === "location") {
          link.removeAttribute("aria-current");
        }
      });
    };

    const updateCurrentLink = () => {
      const marker = window.innerHeight * 0.3;
      let currentTarget;
      targets.forEach((target) => {
        if (target.section.getBoundingClientRect().top <= marker) {
          currentTarget = target;
        }
      });
      setCurrentLink(currentTarget?.link);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(updateCurrentLink, {
        rootMargin: "-25% 0px -65% 0px",
      });
      targets.forEach(({ section }) => observer.observe(section));
    } else {
      window.addEventListener("scroll", updateCurrentLink, { passive: true });
      window.addEventListener("resize", updateCurrentLink);
    }

    updateCurrentLink();
  },
};
