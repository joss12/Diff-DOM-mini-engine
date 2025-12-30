import { createElement } from "../src/createElement";
import { diff } from "../src/diff";

const oldVNode = createElement("div", { id: "box" }, "Old");
const newVNode = createElement("div", { id: "box", class: "new" }, "New");

const patches = diff(oldVNode, newVNode);

console.log("Test Diff Output:\n", JSON.stringify(patches, null, 2));

if (
  patches[0].some((p) => p.type === "PROPS" && p.props.class === "new") &&
  patches[0].some((p) => p.type === "TEXT" && p.text === "New")
) {
  console.log("Diff test passed!");
} else {
  console.log("Diff test failed.");
}
