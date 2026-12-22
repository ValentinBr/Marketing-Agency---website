import { updateBrief } from "./brief.js";

const heroNeeds = {
  "Programmatic planning & strategy": "Shape media plans, campaign approaches, audiences.",
  "Programmatic trading support": "Campaign implementation, optimisation, and troubleshooting.",
  "DSP audits & troubleshooting": "Pacing, optimisation, and agreed campaign updates.",
};

export const heroBrief = {
  id: "hero-brief",
  initialize() {
    const hero = document.querySelector(".hero");
    if (!hero) {
      return;
    }

    const agencyInput = hero.querySelector(".agency-name-input");
    const brandName = hero.querySelector(".brand-name");

    if (agencyInput && brandName) {
      agencyInput.addEventListener("input", () => {
        const agency = agencyInput.value.trim();
        const nextName = agency || "your brand";
        const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (brandName.textContent !== nextName) {
          if (!reducedMotion) {
            brandName.classList.remove("is-changing");
            void brandName.offsetWidth;
            brandName.classList.add("is-changing");
          }

          brandName.textContent = nextName;
          if (!reducedMotion) {
            window.requestAnimationFrame(() => brandName.classList.remove("is-changing"));
          }
        }

        updateBrief("agency", agency);
      });
    }

    const orbitButtons = hero.querySelectorAll("[data-hero-need]");
    const visual = hero.querySelector(".hero-visual");
    const selection = hero.querySelector(".orbit-selection");

    if (!visual || !selection || orbitButtons.length === 0) {
      return;
    }

    orbitButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const need = button.dataset.heroNeed;
        if (!need || !Object.prototype.hasOwnProperty.call(heroNeeds, need)) {
          return;
        }

        orbitButtons.forEach((option) => {
          option.setAttribute("aria-pressed", String(option === button));
        });
        visual.classList.add("has-selection");
        selection.textContent = heroNeeds[need];
        updateBrief("need", need);
      });
    });
  },
};
