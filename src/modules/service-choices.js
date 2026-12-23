import { BRIEF_CHANGE_EVENT, getBrief, updateBrief } from "./brief.js";

const platforms = ["Display & Video 360", "Amazon DSP", "Adform", "Other small independent DSPs"];

export const serviceChoices = {
  id: "service-choices",
  initialize() {
    const choiceGroup = document.querySelector(".service-choices");
    const choiceButtons = document.querySelectorAll("[data-service-choice]");
    const cards = [...document.querySelectorAll("[data-service-card]")];
    const platformButtons = document.querySelectorAll(".platform-choice");

    if (!choiceGroup || choiceButtons.length === 0 || cards.length === 0) {
      return;
    }

    let activeNeed = "";
    let activePlatform = "";

    const prefersReducedMotion = () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const updateAgencyLabel = (agency) => {
      const label = document.querySelector(".white-label-scene .agency-label");
      if (label) {
        label.textContent = agency || "Your agency";
      }
    };

    const replayScene = (card) => {
      const scene = card.querySelector(".service-scene");
      if (!scene) {
        return;
      }

      scene.classList.remove("is-playing");
      if (prefersReducedMotion()) {
        return;
      }

      void scene.offsetWidth;
      scene.classList.add("is-playing");
    };

    const setActiveNeed = (need, shouldReplay, shouldScroll) => {
      const selectedCard = cards.find((card) => card.dataset.serviceCard === need);
      activeNeed = selectedCard ? need : "";

      choiceButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.serviceChoice === activeNeed));
      });

      cards.forEach((card) => {
        const selected = card === selectedCard;
        card.classList.toggle("is-highlighted", selected);
        card.classList.toggle("is-dimmed", Boolean(selectedCard) && !selected);
      });

      if (!selectedCard) {
        return;
      }

      updateAgencyLabel(getBrief().agency);
      if (shouldReplay) {
        replayScene(selectedCard);
      }

      if (shouldScroll) {
        const bounds = selectedCard.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
          selectedCard.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "center",
          });
        }
      }
    };

    const setActivePlatform = (platform) => {
      activePlatform = platforms.includes(platform) ? platform : "";
      platformButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.textContent.trim() === activePlatform));
      });
    };

    choiceButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const need = button.dataset.serviceChoice;
        setActiveNeed(need, true, true);
        updateBrief("need", activeNeed);
      });
    });

    platformButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setActivePlatform(button.textContent.trim());
        updateBrief("platform", activePlatform);
      });
    });

    document.addEventListener(BRIEF_CHANGE_EVENT, (event) => {
      const nextBrief = event.detail;
      if (!nextBrief || typeof nextBrief !== "object") {
        return;
      }

      if (nextBrief.need !== activeNeed) {
        setActiveNeed(nextBrief.need, true, false);
      }
      if (nextBrief.platform !== activePlatform) {
        setActivePlatform(nextBrief.platform);
      }
      if (typeof nextBrief.agency === "string") {
        updateAgencyLabel(nextBrief.agency);
      }
    });

    const initialBrief = getBrief();
    setActiveNeed(initialBrief.need, false, false);
    setActivePlatform(initialBrief.platform);
    updateAgencyLabel(initialBrief.agency);
  },
};
