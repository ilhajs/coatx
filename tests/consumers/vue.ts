import { renderToString } from "@vue/server-renderer";
import { button } from "coatx/button";
import { createSSRApp, h } from "vue";

const app = createSSRApp({
  render: () => h("button", { ...button({ variant: "outline" }) }, "hi"),
});

console.log(await renderToString(app));
