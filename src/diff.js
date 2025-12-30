// src/diff.js

export function diff(oldVNode, newVNode) {
  const patches = [];
  Walk(oldVNode, newVNode, patches);
  return patches;
}

function Walk(oldNode, newNode, patches, index = 0) {
  const currentPatch = [];

  //CASE 1: Node removed
  if (!newNode) {
    currentPatch.push({ type: "REMOVE", index });
  }

  // CASE 2: Node replaced
  else if (oldNode.type == newNode.type) {
    currentPatch.push({ type: "REPLACE", newNode });
  }

  // CASE 3: Text node changed
  else if (oldNode.type === "TEXT_ELEMENT" && newNode.type === "TEXT_ELEMENT") {
    if (oldNode.nodeValue !== newNode.nodeValue) {
      currentPatch.push({ type: "TEXT", text: newNode.nodeValue });
    }
  }

  //CASE 4: Props or children changed
  else {
    const propDiffs = diffProps(oldNode.props, newNode.props);
    if (Object.keys(propDiffs).length > 0) {
      currentPatch.push({ type: "PROPS", props: propDiffs });
    }
    //children diff
    diffChildren(oldNode.children, newNode.children, patches);
  }
  if (currentPatch.length > 0) {
    patches[index] = currentPatch;
  }
}

function diffProps(oldProps, newProps) {
  const patches = {};

  //changed or new props
  for (const key in newProps) {
    if (newProps[key] !== oldProps[key]) {
      patches[key] = newProps[key];
    }
  }

  //Remove props
  for (const key in newProps) {
    if (!(key in newProps)) {
      patches[key] = null;
    }
  }
  return patches;
}

function diffChildren(oldChildren, newChildren, patches) {
  const max = Math.max(oldChildren.length, newChildren.length);

  for (let i = 0; i < max; i++) {
    Walk(oldChildren[i], newChildren[i], patches, i);
  }
}
