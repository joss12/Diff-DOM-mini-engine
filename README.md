# 🧠 DOM Diffing Engine

A minimal Virtual DOM diffing built from scratch in JavaScript — inspired by React's internal reconciliation system.

---

## 📦 Features

- 🔧 `createElement()` - virtual DOM factory (like React.createElement)
- 🧱 `render()` - turns vDOM into real DOM
- 🔍 `diff()` - finds minimal set of changes between old/new vDOM
- 🛠 `patch()` - applies the diff to the real DOM

---

## 🧠 Why This Project Matters

This project showcases how modern frameworks like React and Preact optimize DOM rendering. Instead of blindly re-rendering, we:
- Diff two virtual DOM trees
- Generate patch instructions
- Update only what has changed

This proves you understand:
- Tree traversal
- Immutable UI updates
- Real DOM cost minimization
- Component rendering architecture

---

## 📁 File Structure


