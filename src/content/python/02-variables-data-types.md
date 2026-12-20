## Variables & Data Types
Variables are names that point to objects. Every value in Python has a type, and knowing which types are mutable is one of the most asked interview topics.
---
### 🔹 Variable ⭐
> A variable is a name that refers to an object in memory. Python creates the variable when you first assign it; no declaration or type is needed, and the same name can later point to a value of another type.
```python
x = 10
x = "ten"          # same name, now a string
a, b, c = 1, 2, 3  # multiple assignment
a, b = b, a        # swap without a temp variable
print(a, b)
# 2 1
```
- Naming rules → letters, digits, underscore; can't start with a digit; case-sensitive; snake_case by convention; UPPER_CASE for constants
---
### 🔹 Built-in Data Types ⭐
| Category | Types | Example |
| Numbers | int, float, complex | 10, 3.14, 2+3j |
| Text | str | "hello" |
| Boolean | bool | True, False |
| Sequence | list, tuple, range | [1, 2], (1, 2), range(5) |
| Mapping | dict | {"a": 1} |
| Set | set, frozenset | {1, 2} |
| None | NoneType | None |
| Binary | bytes, bytearray | b"hi" |
---
### 🔹 type() and isinstance()
```python
type(10)  # → <class 'int'>
type(3.5)  # → <class 'float'>
type("hi")  # → <class 'str'>
type(None)  # → <class 'NoneType'>
isinstance(True, int)  # → True
```
- bool is a subclass of int: True == 1 and False == 0
- Prefer isinstance() over type() == because it respects inheritance
---
### 🔹 Numbers
```python
7 / 2  # → 3.5
7 // 2  # → 3
-7 // 2  # → -4
7 % 3  # → 1
2 ** 10  # → 1024
0.1 + 0.2  # → 0.30000000000000004
round(2.5), round(3.5)  # → (2, 4)
```
- / always returns a float; // is floor division (rounds down, towards negative infinity)
- Floats are binary approximations; use round() or the decimal module for money
- round() uses banker's rounding: .5 goes to the nearest even number
- Python ints have unlimited size: 2 ** 100 works
---
### 🔹 Type Conversion (Casting)
```python
int("42")  # → 42
float("3.5")  # → 3.5
str(100)  # → '100'
int(3.99)  # → 3
bool(0), bool(""), bool([]), bool("0")  # → (False, False, False, True)
list("abc")  # → ['a', 'b', 'c']
```
- Falsy values → 0, 0.0, "", [], {}, set(), (), None, False. Everything else is truthy (even "0" and [0])
---
### 🔹 Mutable vs Immutable ⭐
> Immutable objects cannot be changed after creation (int, float, str, tuple, bool, frozenset); "changing" them creates a new object. Mutable objects can be changed in place (list, dict, set, bytearray, most class instances).
```python
s = "hi"
old_id = id(s)
s += "!"                 # creates a new string object
print(id(s) == old_id)   # a different object now

nums = [1, 2]
before = id(nums)
nums.append(3)     # same list changed in place
print(id(nums) == before, nums)
# False
# True [1, 2, 3]
```
- Only immutable (hashable) objects can be dict keys or set items
---
### 🔹 None
> None is Python's "no value" object (like null). There is only one None, so compare with is None, not == None.
```python
result = None
print(result is None)
# True
```
---
### 🎯 Interview Questions
- What are Python's built-in data types? → Numbers (int, float, complex), str, bool, list, tuple, range, dict, set, frozenset, bytes and NoneType.
- Mutable vs immutable types? ⭐ → Immutable: int, float, str, tuple, bool, frozenset (can't change in place). Mutable: list, dict, set and most objects (can change in place).
- Difference between / and //? → / is true division and always returns a float; // is floor division and rounds down.
- Why is 0.1 + 0.2 not equal to 0.3? → Floats are stored in binary and 0.1 can't be represented exactly. Use math.isclose, round or decimal.Decimal.
- What values are falsy in Python? → False, None, 0, 0.0, empty string, and empty containers ([], (), {}, set()).
- Why use `is None` instead of `== None`? → None is a singleton, is checks identity and can't be fooled by a custom __eq__.
### ✍️ Practice Task
- Print the type of 10 different values, including None and a function.
- Show with id() that a list changes in place but a string does not.
