import { button } from "coatx/button";

const attrs = button({ variant: "outline" });
const html = `<button class="${attrs.class}"${attrs.style ? ` style="${attrs.style}"` : ""}>hi</button>`;

console.log(html);
