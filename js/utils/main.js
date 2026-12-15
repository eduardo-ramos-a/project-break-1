import { footer, icon } from "../templates/template.js";

const siteFooter = document.querySelector("footer");
const siteTitle = document.querySelector("head");

if (siteFooter) {
  siteFooter.innerHTML = footer;
}

if (siteTitle) {
  siteTitle.insertAdjacentHTML("beforeend", icon);
}
