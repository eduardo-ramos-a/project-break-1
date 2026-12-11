import { footer } from "../templates/template.js";

const siteFooter = document.querySelector("footer");

if (siteFooter) {
  siteFooter.innerHTML = footer;
}
