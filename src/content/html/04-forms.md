## Forms & Inputs
Forms collect user input like login details, search text or checkout information, and send it to a server or handle it with JavaScript.
---
### 🔹 form ⭐
> The form element groups input controls and submits their values. action is the URL to send data to, and method is GET (data in the URL) or POST (data in the request body).
```html
<form action="/login" method="POST">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />

  <label for="password">Password</label>
  <input id="password" name="password" type="password" minlength="8" required />

  <button type="submit">Login</button>
</form>
```
---
### ⚖️ GET vs POST
| | GET | POST |
| Data sent in | URL query string | Request body |
| Visible in URL | ✅ Yes | ❌ No |
| Use for | Search, filters | Login, create data |
| Bookmarkable | ✅ | ❌ |
---
### 🔹 label
> label describes an input. Connecting it with for and id lets users click the text to focus the input and lets screen readers announce it.
---
### 🔹 Input Types (HTML5)
> HTML5 input types give the right mobile keyboard, built-in validation and native pickers.
- text, email, password, number, tel, url, search
- date, time, datetime-local, month
- checkbox, radio, range, color, file
- hidden, submit, reset
---
### 🔹 Other Form Elements
```html
<textarea name="address" rows="3"></textarea>

<select name="size">
  <option value="">Choose size</option>
  <option value="m">M</option>
  <option value="l">L</option>
</select>

<input type="radio" name="pay" value="upi" id="upi" /> <label for="upi">UPI</label>
<input type="checkbox" name="terms" id="terms" /> <label for="terms">Accept terms</label>

<fieldset>
  <legend>Shipping</legend>
  ...
</fieldset>
```
- Radio buttons with the same name form a group (only one can be selected).
- fieldset + legend group related fields (good for accessibility).
---
### 🔹 Built-in Validation
> HTML5 can validate fields without JavaScript using attributes like required, minlength, maxlength, min, max, pattern and type.
```html
<input type="text" pattern="[0-9]{6}" title="6 digit PIN code" required />
```
- novalidate on form turns off browser validation (when using custom validation in React).
---
### 🔹 Important Attributes
- name → key used when the form data is sent
- value → the current value
- placeholder → hint text (not a replacement for label)
- disabled vs readonly → disabled is not sent and not focusable; readonly is sent and focusable but can't be edited
- autocomplete → helps browsers autofill (email, current-password)
---
### 🔹 Button Types ⭐
> Inside a form, a button is type="submit" by default. Use type="button" for buttons that should not submit the form.
---
### 🔹 Handling Forms in JavaScript
```js
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload
  const data = Object.fromEntries(new FormData(form));
  console.log(data); // { email: "...", password: "..." }
});
```
---
### 🎯 Interview Questions
- Difference between GET and POST in forms? → GET puts the data in the URL query string (visible, bookmarkable, for searches); POST sends it in the request body (for logins and creating data).
- Why is label important? → Clicking it focuses the input, and screen readers announce the field's name.
- Difference between disabled and readonly? → disabled fields can't be focused and aren't submitted; readonly fields can be focused and are submitted but can't be edited.
- What is the default type of a button inside a form? → submit. Use type="button" for other actions.
- How does HTML5 validation work? → Attributes like required, type, pattern, min/max and minlength are checked on submit; the browser blocks submission and shows a message if one fails.
- What is FormData? → A browser API that collects a form's name/value pairs, which you can send with fetch or turn into an object with Object.fromEntries.
### ✍️ Practice Task
- Build a signup form with email, password, gender (radio), country (select) and terms (checkbox).
- Handle the submit with JavaScript and log the values using FormData.
