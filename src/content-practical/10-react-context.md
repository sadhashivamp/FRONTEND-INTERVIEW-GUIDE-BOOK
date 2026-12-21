---
id: context-logged-in-user
title: Context in a real feature: the logged-in user everywhere
tech: react
topic: context-api-prop-drilling
minutes: 6
summary: Share the logged-in user with the header, sidebar and pages without passing props through every component.
---
## Where you see it
After login, the header shows your name, the sidebar shows your role, and the settings page needs your email. Passing `user` as a prop through every level ("prop drilling") gets messy fast. Context lets any component read it directly.
- Logged-in user and permissions
- Theme (light or dark) and language
- Shopping cart shared across pages

## Understand the flow
```flow
Create AuthContext | createContext(null) :: The context is just a channel. It holds no data until a Provider gives it a value.
AuthProvider wraps the app | value = { user, login, logout } :: The provider owns the state and puts it on the channel.
!info Header calls useAuth() | useContext(AuthContext) :: Any component inside the provider can read the value, at any depth, with no props in between.
User clicks Log out | logout() sets user = null :: The provider's state changes.
!warn Every component using the context re-renders :: Even if it only needs one field. Split contexts or memoize the value when it matters.
?Is the user logged in? :: Components decide what to show from the shared value.
YES: Show name and Log out || NO: Show the Login button
```

## Build it step by step
### Step 1: Create the context and a hook
```jsx
const AuthContext = createContext(null);
const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
```
### Step 2: The provider owns the state
```jsx
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, login: setUser, logout: () => setUser(null) }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
```
### Step 3: Read it anywhere
```jsx
function Header() {
  const { user, logout } = useAuth();
  return user ? <button onClick={logout}>Log out {user.name}</button> : <span>Guest</span>;
}
```

## Try it
```jsx
const AuthContext = createContext(null);

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(
    () => ({ user, login: (name) => setUser({ name, role: "admin" }), logout: () => setUser(null) }),
    [user]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function Header() {
  const { user, login, logout } = useAuth();
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: 10, background: "#17171a", color: "#fff", borderRadius: 8 }}>
      <b>&lt;PSS app=&#123;FIG&#125;/&gt;</b>
      {user ? <button onClick={logout}>Log out {user.name}</button> : <button onClick={() => login("Chinna")}>Log in</button>}
    </header>
  );
}

function Sidebar() {
  const { user } = useAuth();
  return <p>Role: {user ? user.role : "guest"}</p>;
}

function Page() {
  // no props passed through Page: Header and Sidebar read the context themselves
  return (
    <>
      <Header />
      <Sidebar />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Page />
    </AuthProvider>
  );
}
```

## Common mistakes
- Using context for everything, including fast-changing values like an input's text: every consumer re-renders.
- Creating a new value object on every render without useMemo, which re-renders all consumers even when nothing changed.
- Reading the context outside its provider and getting `null`. A custom hook that throws makes this obvious.
- Reaching for context when passing props one or two levels is simpler, or when component composition (children) solves it.

## Explain it in an interview
> Context passes a value to any component below its provider without prop drilling. I create the context, put the state and actions in a provider with a memoized value, and expose a custom hook like useAuth that throws if used outside the provider. Every consumer re-renders when the value changes, so I keep contexts small and split by concern, and use a state library for large, frequently changing state.
