## Forms in React
Forms are everywhere: login, search, checkout. React gives two ways to handle input values, and libraries like React Hook Form make big forms easier.
---
### 🔹 Controlled Component ⭐
> A controlled component is a form element whose value is stored in React state. The input shows the state value, and every change updates the state through onChange. React is the single source of truth.
```jsx
function LoginForm() {
  const [email, setEmail] = useState("");
  return (
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />
  );
}
```
---
### 🔹 Uncontrolled Component ⭐
> An uncontrolled component keeps its value in the DOM itself. We read the value only when needed, using a ref (or FormData on submit). defaultValue sets the starting value.
```jsx
function SearchForm() {
  const inputRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputRef.current.value);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="shoes" />
    </form>
  );
}
```
---
### ⚖️ Controlled vs Uncontrolled
| | Controlled | Uncontrolled |
| Value stored in | React state | DOM |
| Read value | From state anytime | With ref / FormData |
| Instant validation | ✅ Easy | ❌ Harder |
| Re-renders on typing | ✅ Yes | ❌ No |
| Example | value + onChange | ref + defaultValue |
- File inputs are always uncontrolled.
---
### 🔹 Multiple Inputs with One State Object
```jsx
const [form, setForm] = useState({ name: "", email: "", city: "" });
const handleChange = (e) => {
  const { name, value } = e.target;
  setForm((prev) => ({ ...prev, [name]: value }));
};
<input name="name" value={form.name} onChange={handleChange} />
<input name="email" value={form.email} onChange={handleChange} />
```
---
### 🔹 Checkbox, Radio & Select
```jsx
<input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
<select value={size} onChange={(e) => setSize(e.target.value)}>
  <option value="m">M</option>
  <option value="l">L</option>
</select>
```
---
### 🔹 Submit & Validation
```jsx
const handleSubmit = (e) => {
  e.preventDefault(); // stop page reload
  const errors = {};
  if (!form.email.includes("@")) errors.email = "Invalid email";
  if (form.name.trim().length < 3) errors.name = "Name too short";
  setErrors(errors);
  if (Object.keys(errors).length === 0) submitData(form);
};
```
---
### 🔹 React Hook Form + Zod ⭐
> React Hook Form manages forms with uncontrolled inputs and refs, so it re-renders much less and has built-in validation. Zod (or Yup) defines a validation schema.
```jsx
const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm({ resolver: zodResolver(schema) });

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register("email")} />
  {errors.email && <p>{errors.email.message}</p>}
  <button disabled={isSubmitting}>Login</button>
</form>
```
---
### 🎯 Interview Questions
- Difference between controlled and uncontrolled components? ⭐ → Controlled inputs keep their value in React state (value + onChange); uncontrolled inputs keep it in the DOM and you read it with a ref or FormData.
- When would you use an uncontrolled component? → Simple forms read only on submit, file inputs, integrating non-React libraries, or very large forms where re-rendering on every key is costly.
- How do you handle many inputs with one handler? → Give each input a name and update state with a computed key: setForm((p) => ({ ...p, [e.target.name]: e.target.value })).
- Why call e.preventDefault() on submit? → To stop the browser's default full-page form submission and reload.
- What is React Hook Form and why is it fast? → A form library that registers uncontrolled inputs with refs, so typing doesn't re-render the whole form; it also handles validation and errors.
- Difference between value and defaultValue? → value makes the input controlled by React; defaultValue only sets the initial value and leaves the input uncontrolled.
### ✍️ Practice Task
- Build a signup form with validation messages (controlled).
- Rebuild it with React Hook Form + Zod.
