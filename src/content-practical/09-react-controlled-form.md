---
id: controlled-form-signup
title: Controlled forms in a real feature: a signup form
tech: react
topic: forms-in-react
minutes: 6
summary: Keep inputs in state, validate as the user types, show errors at the right time and block double submits.
---
## Where you see it
Signup, checkout, address and login forms. The form needs to know every value to validate it, enable the button and send it, which is what a controlled component gives you.
- Login and signup
- Checkout and address forms
- Filters and search panels

## Understand the flow
```flow
User types in Email | onChange fires :: The input never changes itself: React passes value from state.
setValues({ ...values, email }) | state updates :: One object holds all fields; the input's name tells us which key to update.
Re-render with the new value | input shows what was typed :: State is the single source of truth.
!info Validate from state | errors are derived, not stored :: e.g. email must match a pattern, password needs 8+ characters.
User leaves the field | onBlur marks it touched :: Errors appear only after the user has finished with a field, not on the first key.
?Is the form valid on Submit? :: preventDefault stops the page reload; we check every rule.
YES: Send it | disable the button while sending || NO: Show all errors | focus the first invalid field
```

## Build it step by step
### Step 1: One state object, one change handler
```jsx
const [values, setValues] = useState({ email: "", password: "" });
const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
```
### Step 2: Derive errors
```jsx
const errors = {
  email: /^\S+@\S+\.\S+$/.test(values.email) ? "" : "Enter a valid email",
  password: values.password.length >= 8 ? "" : "At least 8 characters",
};
```
### Step 3: Submit once
```jsx
const [sending, setSending] = useState(false);
const onSubmit = async (e) => {
  e.preventDefault();
  if (Object.values(errors).some(Boolean) || sending) return;
  setSending(true);
  await api.signup(values);
  setSending(false);
};
```

## Try it
```jsx
export default function SignupForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const errors = {
    email: /^\S+@\S+\.\S+$/.test(values.email) ? "" : "Enter a valid email",
    password: values.password.length >= 8 ? "" : "At least 8 characters",
  };
  const valid = !errors.email && !errors.password;

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!valid || sending) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 800)); // fake API
    setSending(false);
    setDone(true);
  };

  if (done) return <p>✅ Account created for {values.email}</p>;

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "grid", gap: 8, maxWidth: 280 }}>
      <label>
        Email
        <input name="email" value={values.email} onChange={onChange} onBlur={onBlur} style={{ width: "100%" }} />
      </label>
      {touched.email && errors.email && <small style={{ color: "#c62828" }}>{errors.email}</small>}
      <label>
        Password
        <input name="password" type="password" value={values.password} onChange={onChange} onBlur={onBlur} style={{ width: "100%" }} />
      </label>
      {touched.password && errors.password && <small style={{ color: "#c62828" }}>{errors.password}</small>}
      <button type="submit" disabled={sending}>{sending ? "Creating…" : "Create account"}</button>
    </form>
  );
}
```

## Common mistakes
- Setting `value` without `onChange`: the input becomes read-only.
- Switching between `undefined` and a string value, which triggers the "uncontrolled to controlled" warning. Start with `""`.
- Forgetting `e.preventDefault()`, so the page reloads on submit.
- Showing every error before the user has typed anything.
- Not disabling submit while sending, so a double click creates two accounts.

## Explain it in an interview
> In a controlled form, React state holds every input's value and onChange updates it, so state is the single source of truth. I keep all fields in one object updated by the input's name, derive the errors from the values, show them after a field is touched, prevent the default submit, and disable the button while the request is in flight. For large forms I'd use React Hook Form with Zod.
