## React Introduction & Virtual DOM
React is the most popular library for building user interfaces. Its core ideas are components, declarative UI and efficient updates through the Virtual DOM.
---
### 🔹 React ⭐
> React is an open-source JavaScript library created by Meta (Facebook) for building fast, interactive user interfaces using reusable components. It focuses only on the view layer (UI), so routing, data fetching and global state come from other libraries or frameworks like Next.js.
---
### 🔹 Why React?
- Component-based: build UI from small reusable pieces
- Declarative: describe what the UI should look like for a given state
- Fast updates with the Virtual DOM and reconciliation
- One-way data flow: predictable and easier to debug
- Huge ecosystem and community (Next.js, Redux, React Native)
---
### 🔹 Library vs Framework
> React is a library: we call it and choose other tools for routing, state and data. A framework (Angular, Next.js) provides a full structure and calls our code. Next.js is a framework built on top of React.
---
### 🔹 Declarative vs Imperative
> Imperative code says HOW to change the UI step by step (document.createElement, appendChild). Declarative code says WHAT the UI should be for the current state, and React figures out the DOM changes.
```jsx
// Imperative (plain DOM)
const modal = document.createElement("div");
modal.className = "modal";
document.body.appendChild(modal);

// Declarative React
{isOpen && <Modal />}
```
---
### 🔹 Real DOM Problem
> Updating the real DOM is slow because each change can trigger layout and paint. Manually tracking what changed in a big app is error-prone.
---
### 🔹 Virtual DOM ⭐
> The Virtual DOM is a lightweight JavaScript object representation of the real DOM kept in memory. When state changes, React creates a new virtual tree, compares it with the previous one, and applies only the minimum required changes to the real DOM.
---
### 🔹 Reconciliation & Diffing ⭐
> Reconciliation is the process React uses to compare the new Virtual DOM with the old one (diffing) and decide what to update in the real DOM. React's diffing algorithm is O(n) because of two assumptions:
1. Elements of different types produce different trees (div → span = rebuild that subtree)
1. Keys tell React which list items are the same between renders
---
### 🔹 React Fiber
> Fiber is React's reconciliation engine (since React 16). It splits rendering work into small units that can be paused, prioritized and resumed, which makes concurrent features (like useTransition) possible.
---
### 🔹 How a React App Starts
```jsx
// main.jsx
import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App />);
```
- index.html has one div with id="root"; React renders the whole app inside it → Single Page Application (SPA).
---
### 🔹 Creating a Project
```bash
npm create vite@latest my-app -- --template react-ts
npx create-next-app@latest   # full-stack React framework
```
- Create React App (CRA) is deprecated; use Vite or Next.js.
---
### 🔹 React vs React DOM vs React Native
> react contains the core (components, hooks). react-dom renders to the browser DOM. React Native renders to native mobile UI.
---
### 🎯 Interview Questions
- What is React? Is it a library or a framework? → A JavaScript library by Meta for building UIs from components. It is a library because it only handles the view; you choose tools for routing, data and state (Next.js is the framework built on it).
- What is the Virtual DOM and how does it improve performance? → An in-memory JavaScript copy of the UI. React diffs the new copy against the old one and updates only what changed in the real DOM, avoiding slow, unnecessary DOM work.
- What is reconciliation / diffing? → The process of comparing the new and old virtual trees to work out the minimal DOM updates, using element types and keys to match nodes.
- What is React Fiber? → React's reconciliation engine since v16, which breaks rendering into small units of work that can be paused and prioritised, enabling concurrent features.
- Declarative vs imperative programming? → Declarative describes what the UI should look like for the current state; imperative lists the exact DOM steps to get there.
- What is a Single Page Application? → An app that loads one HTML page and updates the content with JavaScript as you navigate, instead of loading a new page from the server each time.
### ✍️ Practice Task
- Create a Vite React project and explore main.jsx and App.jsx.
- Open React DevTools and look at the component tree.
