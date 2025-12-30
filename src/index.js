import { createElement } from "./createElement.js";
import { render } from "./render.js";
import { diff } from "./diff.js";
import { patch } from "./patch.js";
const oldVNode = createElement(
  "div",
  { id: "root" },
  createElement("h1", {}, "DOM Diffing Engine"),
  createElement("p", {}, "Initial content"),
);

const newVNode = createElement(
  "div",
  { id: "root", class: "updated" },
  createElement("h1", {}, "Updated Engine!"),
  createElement("p", {}, "This paragraph has changed"),
  createElement("span", {}, "New span element"),
);

//Version 1
//const vdom = createElement(
//  "div",
//  { id: "app", class: "highlight" },
//  createElement("h1", {}, "Hello Universe"),
//  createElement("p", {}, "Updated paragraph"),
//  createElement("span", {}, "New Node!"),
//);

const $app = document.getElementById("app");

render(oldVNode, $app);

//setTimeout(() => {
//  const patches = diff(oldVNode, newNode);
//  patch($app.firstChild, patches);
//}, 2000);

document.addEventListener("DOMContentLoaded", () => {
  const $btn = document.getElementById("update");
  $btn.addEventListener("click", () => {
    const patches = diff(oldVNode, newVNode);
    patch($app.firstChild, patches);
  });
});
