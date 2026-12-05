import { button } from "coatx/button";
import { reactProps } from "coatx/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const html = renderToString(
  createElement("button", reactProps(button({ variant: "outline" })), "hi")
);

console.log(html);
