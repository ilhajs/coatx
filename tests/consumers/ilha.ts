import { button } from "coatx/button";
import { h, renderToString } from "ilha";

console.log(
  await renderToString(() =>
    h("button", { ...button({ variant: "outline" }) }, "hi")
  )
);
