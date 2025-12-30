// src/render.js

export function render(vnode, container) {
  const dom = createDom(vnode);
  container.appendChild(dom);
}

export function createDom(vnode) {
  const { type, props, children, nodeValue } = vnode;

  // Handle raw text
  if (type === "TEXT_ELEMENT") {
    return document.createTextNode(nodeValue);
  }

  // Create real DOM node
  const dom = document.createElement(type);

  // Assign props (attributes)
  for (const key in props) {
    dom.setAttribute(key, props[key]);
  }

  // Recursively render children
  children.forEach((child) => {
    const childDom = createDom(child);
    dom.appendChild(childDom);
  });

  return dom;
}
