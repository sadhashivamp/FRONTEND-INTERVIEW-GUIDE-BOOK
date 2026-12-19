## Context API & Prop Drilling
Context lets us share data (like the logged-in user, theme or language) with many components without passing props through every level.
---
### 🔹 Prop Drilling ⭐
> Prop drilling is passing props through many intermediate components that don't need the data, only so a deeply nested child can use it. It makes code hard to maintain.
```jsx
<App user={user}>
  <Layout user={user}>
    <Navbar user={user}>
      <Avatar user={user} /> {/* only Avatar needs it */}
    </Navbar>
  </Layout>
</App>
```
---
### 🔹 Context API ⭐
> The Context API is a built-in React feature to share values across the component tree without passing props manually. It has three parts: createContext (creates it), a Provider (supplies the value), and useContext (reads the value).
```jsx
// 1. Create
const ThemeContext = createContext("light");

// 2. Provide
function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}

// 3. Consume (any depth)
function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme}</button>
  );
}
```
---
### 🔹 Provider + Custom Hook Pattern (Best Practice)
```jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (u) => setUser(u);
  const logout = () => setUser(null);
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
```
---
### 🔹 Context Re-render Problem ⭐
> Every component that uses a context re-renders whenever the Provider's value changes. If the value is a new object on every render, all consumers re-render every time.
- Memoize the value with useMemo
- Split contexts (e.g. AuthContext and ThemeContext separately, or state and dispatch separately)
- For frequently changing global state, use Redux / Zustand, which support selectors
---
### 🔹 When to Use Context
- ✅ Theme, language, logged-in user, feature flags: data that changes rarely
- ❌ Large, frequently updated app state (a cart with many updates, real-time data): prefer Redux Toolkit / Zustand
---
### 🔹 Other Ways to Avoid Prop Drilling
- Component composition (pass components as children)
- State management libraries (Redux Toolkit, Zustand, Jotai)
- Server state libraries for API data (React Query / RTK Query)
---
### 🔹 Context + useReducer
> Combining Context with useReducer gives a small Redux-like store for medium apps.
```jsx
const CartContext = createContext();
function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}
```
---
### ⚖️ Context vs Redux Toolkit vs Zustand
| | Context | Redux Toolkit | Zustand |
| Built into React | ✅ | ❌ | ❌ |
| Selectors (re-render only what changed) | ❌ | ✅ | ✅ |
| DevTools & middleware | ❌ | ✅ | ✅ (optional) |
| Boilerplate | Low | Medium | Very low |
| Best for | Rarely changing values | Large apps, complex state | Small/medium global state |
---
### 🎯 Interview Questions
- What is prop drilling? How do you avoid it? → Passing props through layers that don't use them. Avoid it with Context, a state library, or composition (passing components as children).
- What is the Context API? Explain its 3 parts. → Built-in shared state: createContext creates it, the Provider supplies a value to its subtree, and useContext reads the nearest value.
- Why do all consumers re-render? How do you prevent it? → Any change to the Provider value re-renders every consumer; memoize the value, split contexts, or use a library with selectors.
- Context vs Redux: when to use which? → Context for rarely changing values (theme, user, locale); Redux Toolkit for large, frequently updated state that needs selectors, middleware and DevTools.
- Can Context replace Redux? → For small apps or simple global values, yes. Context is a way to pass data, not a state manager; for complex, frequently changing state, Redux or Zustand scale better.
### ✍️ Practice Task
- Build a ThemeProvider with light/dark mode and a useTheme hook.
- Build an AuthProvider and use it in a protected route.
