import { BRIEF_CHANGE_EVENT, getBrief, updateBrief } from "./brief.js";

export const approachBrief = {
  id: "approach-brief",
  initialize() {
    const stepContainer = document.querySelector(".approach-steps");
    const steps = [...document.querySelectorAll("[data-approach-step]")];
    const progress = document.querySelector(".approach-progress");
    const progressFill = progress?.querySelector("span");

    if (!stepContainer || steps.length !== 3 || !progress || !progressFill) {
      return;
    }

    let currentStep = 1;

    const renderBrief = (brief) => {
      const needOutput = document.querySelector("[data-approach-need]");
      const platformOutput = document.querySelector("[data-approach-platform]");
      const summary = document.querySelector(".approach-choice-summary");

      if (needOutput) {
        needOutput.textContent = brief.need || "Choose a service below.";
      }
      if (platformOutput) {
        platformOutput.textContent = brief.platform || "Choose a platform below.";
      }
      if (summary) {
        const choices = [
          brief.agency && `Agency: ${brief.agency}`,
          brief.need && `Need: ${brief.need}`,
          brief.platform && `Platform: ${brief.platform}`,
          brief.wayOfWorking && `Working style: ${brief.wayOfWorking}`,
        ].filter(Boolean);
        summary.textContent = choices.length
          ? choices.join(" · ")
          : "Choose details in the steps above to build your brief.";
      }

      document.querySelectorAll("[data-approach-need-choice]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.approachNeedChoice === brief.need));
      });
      document.querySelectorAll("[data-approach-platform-choice]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.approachPlatformChoice === brief.platform));
      });
      document.querySelectorAll("[data-approach-role]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.approachRole === brief.wayOfWorking));
      });
    };

    const setCurrentStep = (stepNumber) => {
      currentStep = Math.max(1, Math.min(3, stepNumber));
      steps.forEach((step) => {
        const active = Number(step.dataset.approachStep) === currentStep;
        step.toggleAttribute("aria-current", false);
        if (active) {
          step.setAttribute("aria-current", "step");
        }
      });
      progress.setAttribute("aria-valuenow", String(Math.round((currentStep / steps.length) * 100)));
      progressFill.style.width = `${(currentStep / steps.length) * 100}%`;
    };

    document.querySelectorAll("[data-approach-need-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        updateBrief("need", button.dataset.approachNeedChoice);
      });
    });
    document.querySelectorAll("[data-approach-platform-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        updateBrief("platform", button.dataset.approachPlatformChoice);
      });
    });
    document.querySelectorAll("[data-approach-role]").forEach((button) => {
      button.addEventListener("click", () => {
        updateBrief("wayOfWorking", button.dataset.approachRole);
      });
    });
    document.querySelectorAll("[data-approach-next]").forEach((button) => {
      button.addEventListener("click", () => setCurrentStep(currentStep + 1));
    });
    document.querySelectorAll("[data-approach-back]").forEach((button) => {
      button.addEventListener("click", () => setCurrentStep(currentStep - 1));
    });

    document.addEventListener(BRIEF_CHANGE_EVENT, (event) => {
      if (event.detail && typeof event.detail === "object") {
        renderBrief(event.detail);
      }
    });

    renderBrief(getBrief());
    setCurrentStep(currentStep);
  },
};
