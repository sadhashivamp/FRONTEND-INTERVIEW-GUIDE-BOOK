## TypeScript with React
Using TypeScript in React means typing props, state, events, refs, hooks and API data, so mistakes are caught while coding instead of in the browser.
---
### 🔹 Typing Props ⭐
> Props are typed using a type or interface, and the component receives them as a typed parameter. Optional props use ?.
```tsx
type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary";
  onClick: () => void;
};

const Button = ({ label, variant = "primary", onClick }: ButtonProps) => (
  <button className={variant} onClick={onClick}>{label}</button>
);
```
---
### 🔹 children Prop
> React.ReactNode is the type for anything React can render (JSX, string, number, array, null). Use it to type children.
```tsx
type CardProps = { title: string; children: React.ReactNode };
const Card = ({ title, children }: CardProps) => (
  <div><h2>{title}</h2>{children}</div>
);
```
---
### 🔹 useState
> useState infers the type from the initial value. When the initial value is null or an empty array, pass the type with a generic.
```tsx
const [count, setCount] = useState(0); // number (inferred)
const [user, setUser] = useState<User | null>(null); // explicit
const [items, setItems] = useState<Product[]>([]);
```
---
### 🔹 Event Types ⭐
> React events have their own types like React.ChangeEvent, React.MouseEvent and React.FormEvent, with the HTML element type as a generic.
```tsx
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setName(e.target.value);
};
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {};
```
---
### 🔹 useRef
> For DOM refs, pass the element type and start with null.
```tsx
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();
```
---
### 🔹 useReducer
> Type the state and use a union of action objects (discriminated union), so each action has the correct payload.
```tsx
type State = { count: number };
type Action =
  | { type: "increment" }
  | { type: "add"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "add": return { count: state.count + action.payload };
  }
}
```
---
### 🔹 useContext
> Create the context with a type. Using a custom hook that throws if the context is missing avoids null checks everywhere.
```tsx
type AuthContextType = { user: User | null; login: (u: User) => void };
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
```
---
### 🔹 Typing API Data
> Define a type for the API response and use it with fetch / axios.
```tsx
type Product = { id: number; title: string; price: number };

async function getProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  return res.json();
}
```
---
### 🔹 Generic Components
> A generic component works with any item type while keeping type safety.
```tsx
type ListProps<T> = { items: T[]; renderItem: (item: T) => React.ReactNode };

function List<T>({ items, renderItem }: ListProps<T>) {
  return <ul>{items.map((item, i) => <li key={i}>{renderItem(item)}</li>)}</ul>;
}
```
---
### 🔹 Extending HTML Element Props
> Use React.ComponentProps or React.ButtonHTMLAttributes to accept all normal HTML props plus your own.
```tsx
type InputProps = React.ComponentProps<"input"> & { label: string };
const Input = ({ label, ...rest }: InputProps) => (
  <label>{label}<input {...rest} /></label>
);
```
---
### 🔹 React.FC vs Normal Function
> React.FC is optional. Most teams now type props directly on a normal function, which is simpler and works well with generics.
---
### 🎯 Interview Questions
- How do you type props and optional props? → Define a type or interface for the props object and annotate the component parameter; add ? for optional props.
- What is the type of children? → React.ReactNode
- How do you type an input onChange event? → (e: React.ChangeEvent<HTMLInputElement>) => void
- How do you type useState with null initial value? → useState<User | null>(null)
- How do you type useRef for a DOM element? → useRef<HTMLInputElement>(null), then use ref.current?.focus()
- How do you create a typed context with a custom hook? → createContext<Type | undefined>(undefined) plus a hook that throws if the context is undefined.
- Should you use React.FC? Why or why not? → It's optional; typing props on a normal function is simpler, avoids implicit children in older versions and works better with generics.
### ✍️ Practice Task
- Convert a small React component (Counter or Todo) to TypeScript.
- Create a generic Select<T> component.
