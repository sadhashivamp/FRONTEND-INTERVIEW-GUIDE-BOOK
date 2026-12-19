## JSX & Components
Components are the building blocks of a React app, and JSX is the HTML-like syntax we use to describe what each component shows.
---
### 🔹 JSX ⭐
> JSX (JavaScript XML) is a syntax extension that lets us write HTML-like code inside JavaScript. It is not understood by browsers directly; tools like Babel or SWC compile it into React.createElement calls (or the jsx() runtime) that return plain JavaScript objects.
```jsx
const el = <h1 className="title">Hello</h1>;
// compiles to:
const el2 = React.createElement("h1", { className: "title" }, "Hello");
```
---
### 🔹 JSX Rules
- Return a single parent element (or a Fragment <>...</>)
- Close all tags: <img />, <input />, <br />
- Use className instead of class, htmlFor instead of for
- Attributes are camelCase: onClick, tabIndex, readOnly
- Inline style is an object: style={{ color: "red", fontSize: 16 }}
- JavaScript expressions go inside { } (no if/for statements inside JSX)
- Comments: {/* comment */}
```jsx
const name = "Chinna";
<p>Hello {name.toUpperCase()}, total: {2 + 3}</p>
```
---
### 🔹 JSX Prevents XSS
> Values inserted with { } are escaped automatically, so user text cannot inject HTML or scripts. dangerouslySetInnerHTML bypasses this, so only use it with sanitized content (e.g. DOMPurify).
---
### 🔹 Component ⭐
> A component is a reusable, independent piece of UI. In modern React, a component is a JavaScript function that takes props and returns JSX. Component names must start with a capital letter.
```jsx
function Welcome({ name }) {
  return <h2>Welcome, {name}</h2>;
}

export default function App() {
  return (
    <>
      <Welcome name="Chinna" />
      <Welcome name="Ravi" />
    </>
  );
}
```
---
### 🔹 Function vs Class Components
> Function components are plain functions and use hooks for state and lifecycle. Class components extend React.Component and use this.state, setState and lifecycle methods. New code uses function components; classes are still needed only for Error Boundaries.
```jsx
class Counter extends React.Component {
  state = { count: 0 };
  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        {this.state.count}
      </button>
    );
  }
}
```
---
### 🔹 Pure Components & Rendering
> React expects components to be pure: the same props and state should give the same JSX, and rendering must not change outside variables or call APIs. Side effects belong in event handlers or useEffect.
---
### 🔹 Component Composition
> Build big UIs by nesting small components (Page → Header, ProductList → ProductCard). Keep components small and focused on one job.
---
### 🔹 Fragments
> Fragments (<>...</> or <React.Fragment>) group elements without adding an extra DOM node.
---
### 🔹 Import / Export Components
```jsx
export default function Header() {} // import Header from "./Header";
export function Footer() {} // import { Footer } from "./Footer";
```
---
### 🎯 Interview Questions
- What is JSX? Can browsers read JSX? → HTML-like syntax inside JavaScript. Browsers can't read it; Babel/SWC compile it to plain JavaScript function calls.
- What does JSX compile to? → React.createElement(type, props, ...children) calls (or the newer jsx() runtime), which return plain objects describing the UI.
- Why className instead of class? → JSX is JavaScript, where class is a reserved keyword, and the DOM property is also called className.
- Why must component names start with a capital letter? → Lowercase tags are treated as HTML elements (<div>); capitalised ones are treated as components.
- Difference between function and class components? → Function components are plain functions using hooks; class components use this.state, setState and lifecycle methods. Function components are the modern standard.
- How does JSX protect against XSS? → Everything inside { } is escaped before rendering, so strings can't become HTML or scripts (unless you use dangerouslySetInnerHTML).
- Why must components be pure? → React may call them many times and in any order (StrictMode, concurrent rendering), so rendering must give the same output with no side effects.
### ✍️ Practice Task
- Break a product page into components: Header, ProductGallery, ProductInfo, Reviews.
- Convert a class component to a function component with hooks.
