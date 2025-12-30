let index = 0;

export function patch(parent, patches) {
  index = 0;
  Walk(parent, patches);
}

function Walk(node, patches) {
  const currentPatches = patches[index];
  index++;

  if (currentPatches) {
    applyPatches(node, currentPatches);
  }

  //Recursively patch child nodes
  const childNodes = node.childNodes;
  for (let i = 0; i < childNodes.length; i++) {
    Walk(childNodes[i], patches);
  }
}

function applyPatches(node, currentPatches) {
  currentPatches.forEach((patch) => {
    switch (patch.type) {
      case "TEXT":
        node.textContent = patch.text;
        break;

      case "REPLACE":
        const newNode = createDom(patch.newNode);
        node.parentNode.replaceChild(newNode, node);
        break;

      case "PROPS":
        for (const [key, value] of Object.entries(patch.props)) {
          if (value === null) {
            node.removeAttribute(key);
          } else {
            node.SetAttribute(key, value);
          }
        }
        break;

      case "REMOVE":
        node.parentNode.removeChild(node);
        break;
    }
  });
}

import { createDom } from "./render.js";
