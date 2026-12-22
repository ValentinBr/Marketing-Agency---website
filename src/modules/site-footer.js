export const currentYear = {
  id: "current-year",
  initialize() {
    const year = document.querySelector("[data-current-year]");

    if (!year) {
      throw new Error("The copyright year element was not found.");
    }

    year.textContent = String(new Date().getFullYear());
  },
};
