import { siteModules } from "./modules/index.js";

siteModules.forEach((module) => module.initialize());

document.documentElement.classList.add("js-enabled");
