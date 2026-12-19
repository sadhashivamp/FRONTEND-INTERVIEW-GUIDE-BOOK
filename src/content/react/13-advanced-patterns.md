## React Advanced Patterns
These patterns solve common problems in bigger apps: reusing logic, handling errors, rendering outside the parent, and building flexible components.
---
### 🔹 Higher-Order Component (HOC)
> A HOC is a function that takes a component and returns a new component with extra props or behavior. It was the main way to reuse logic before hooks (e.g. connect in old Redux, withRouter).
```jsx
function withAuth(Component) {
  return function Protected(props) {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" />;
    return <Component {...props} user={user} />;
  };
}
export default withAuth(Dashboard);
```
---
### 🔹 Render Props
> Render props is a pattern where a component receives a function as a prop and calls it to decide what to render, sharing its internal state.
```jsx
<MouseTracker render={({ x, y }) => <p>Mouse at {x}, {y}</p>} />
```
- Today, custom hooks replace most HOCs and render props.
---
### 🔹 Composition & children ⭐
> Composition means building components by putting other components inside them using children, instead of passing many props. It also helps avoid prop drilling.
```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
<Card>
  <h2>Title</h2>
  <p>Text</p>
</Card>
```
---
### 🔹 Compound Components
> Compound components are a group of components that work together and share state through context, giving a flexible API (like select / option).
```jsx
<Tabs defaultValue="details">
  <Tabs.List>
    <Tabs.Tab value="details">Details</Tabs.Tab>
    <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="details">...</Tabs.Panel>
</Tabs>
```
---
### 🔹 Error Boundaries ⭐
> An error boundary is a class component that catches JavaScript errors in its child tree during rendering and lifecycle methods, logs them, and shows a fallback UI. It does not catch errors in event handlers, async code or server rendering.
```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    logError(error, info);
  }
  render() {
    return this.state.hasError ? <h2>Something went wrong</h2> : this.props.children;
  }
}
// Or use the react-error-boundary library
```
---
### 🔹 Portals ⭐
> createPortal renders children into a DOM node outside the parent component (usually document.body). It is used for modals, tooltips and dropdowns so they are not clipped by parent overflow or z-index. Events still bubble through the React tree.
```jsx
import { createPortal } from "react-dom";
function Modal({ children }) {
  return createPortal(<div className="modal">{children}</div>, document.body);
}
```
---
### 🔹 forwardRef & useImperativeHandle
> forwardRef lets a parent pass a ref to a child's DOM element (React 19 allows ref as a normal prop). useImperativeHandle exposes only chosen methods to the parent.
```jsx
const Input = forwardRef((props, ref) => <input ref={ref} {...props} />);

const VideoPlayer = forwardRef((props, ref) => {
  const videoRef = useRef(null);
  useImperativeHandle(ref, () => ({ play: () => videoRef.current.play() }));
  return <video ref={videoRef} src={props.src} />;
});
```
---
### 🔹 Fragments
> Fragments group multiple elements without adding an extra DOM node. Use the long form when a key is needed.
```jsx
<>
  <td>Name</td>
  <td>Price</td>
</>
<React.Fragment key={item.id}>...</React.Fragment>
```
---
### 🔹 Container vs Presentational Components
> Container components handle data and logic; presentational components only receive props and render UI. Hooks made this split optional, but the idea of separating logic from UI is still useful.
---
### 🎯 Interview Questions
- What is a Higher-Order Component? Give an example. → A function that takes a component and returns an enhanced one, like withAuth(Dashboard) that redirects logged-out users.
- What are render props? Why are hooks preferred now? → A prop that is a function the component calls to render, sharing its state. Hooks share the same logic without extra nesting ("wrapper hell").
- What is an Error Boundary? What can't it catch? → A class component that catches render/lifecycle errors in its children and shows a fallback. It can't catch errors in event handlers, async code (setTimeout, promises), SSR, or itself.
- What is a Portal and when would you use it? → createPortal renders into another DOM node (like document.body) for modals, tooltips and dropdowns, while keeping React events and context.
- What does forwardRef do? → Lets a component receive a ref from its parent and attach it to an inner DOM element (no longer needed in React 19).
- What are compound components? → A set of components (Tabs, Tabs.List, Tabs.Panel) that share state through context and are composed by the user for a flexible API.
### ✍️ Practice Task
- Build a Modal using a Portal that closes on Escape and outside click.
- Wrap a page with an ErrorBoundary and throw an error to test it.
