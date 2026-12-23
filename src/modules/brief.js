export const BRIEF_CHANGE_EVENT = "programmatica:brief-change";

const values = {
  agency: "",
  need: "",
  platform: "",
  wayOfWorking: "",
};

export function getBrief() {
  return { ...values };
}

export function updateBrief(key, value) {
  if (!Object.prototype.hasOwnProperty.call(values, key) || typeof value !== "string") {
    return;
  }

  const nextValue = value.trim();
  if (values[key] === nextValue) {
    return;
  }

  values[key] = nextValue;
  if (typeof document !== "undefined") {
    document.dispatchEvent(new CustomEvent(BRIEF_CHANGE_EVENT, { detail: getBrief() }));
  }
}

export const brief = {
  id: "brief",
  initialize() {},
};
