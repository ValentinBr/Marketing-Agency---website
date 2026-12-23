import { BRIEF_CHANGE_EVENT, getBrief } from "./brief.js";

function createMessage(brief) {
  const subject = brief.agency ? `${brief.agency} is` : "I’m";
  let request = brief.need
    ? `looking for help with ${brief.need}`
    : "looking for programmatic support";

  if (brief.platform) {
    request += `${brief.need ? " on" : " using"} ${brief.platform}`;
  }

  const sentences = [`${subject} ${request}.`];
  if (brief.wayOfWorking) {
    sentences.push(`I’d prefer ${brief.wayOfWorking.toLowerCase()} support.`);
  }

  return `Hi Margareta, ${sentences.join(" ")} Expected timing: `;
}

export const contactBrief = {
  id: "contact-brief",
  initialize() {
    const composer = document.querySelector(".brief-composer");
    if (!composer) {
      return;
    }

    const message = composer.querySelector("#brief-message");
    const copyButton = composer.querySelector(".copy-message");
    const copyStatus = composer.querySelector(".copy-status");
    if (!(message instanceof HTMLTextAreaElement) ||
      !(copyButton instanceof HTMLButtonElement) ||
      !(copyStatus instanceof HTMLElement)) {
      return;
    }

    let editedByVisitor = false;
    message.value = createMessage(getBrief());
    message.addEventListener("input", () => {
      editedByVisitor = true;
    });

    document.addEventListener(BRIEF_CHANGE_EVENT, (event) => {
      if (editedByVisitor) {
        return;
      }
      message.value = createMessage(event.detail);
    });

    copyButton.addEventListener("click", async () => {
      copyStatus.textContent = "";
      try {
        const clipboard = navigator.clipboard;
        if (!clipboard || typeof clipboard.writeText !== "function") {
          throw new Error("Clipboard access is unavailable.");
        }
        await clipboard.writeText(message.value);
        copyStatus.textContent = "Copied";
      } catch {
        message.focus();
        message.select();
        message.setSelectionRange(0, message.value.length);
        copyStatus.textContent = "Copy unavailable. Message selected; copy it manually.";
      }
    });
  },
};
