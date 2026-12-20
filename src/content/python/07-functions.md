## Functions
Functions package reusable logic. Interviewers focus on argument types (*args, **kwargs), the mutable default argument trap, scope (LEGB) and lambdas.
---
### 🔹 Function ⭐
> A function is a named, reusable block of code defined with def. It takes parameters, can return a value with return (or None if there is no return), and is itself an object that can be stored, passed and returned.
```python
def greet(name, greeting="Hello"):
    """Return a greeting message."""
    return f"{greeting}, {name}!"

print(greet("Chinna"))
print(greet("Chinna", greeting="Hi"))

def no_return():
    x = 1
print(no_return())
# Hello, Chinna!
# Hi, Chinna!
# None
```
---
### 🔹 Parameters vs Arguments
- Parameters → names in the function definition (name, greeting)
- Arguments → actual values passed in the call ("Chinna")
- Positional arguments are matched by order; keyword arguments by name (greet(greeting="Hey", name="A"))
---
### 🔹 *args and **kwargs ⭐
> *args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict. The names are a convention; the * and ** matter.
```python
def report(title, *args, **kwargs):
    print(title, args, kwargs)

report("Scores", 90, 85, subject="Math", term=2)

def add(a, b, c):
    return a + b + c
nums = [1, 2, 3]
print(add(*nums))                       # unpack a list into positional args
print(add(**{"a": 1, "b": 2, "c": 3}))  # unpack a dict into keyword args
# Scores (90, 85) {'subject': 'Math', 'term': 2}
# 6
# 6
```
- Order in a definition: def f(pos, /, normal, *args, kw_only, **kwargs). Parameters after * are keyword-only; parameters before / are positional-only
---
### 🔹 Mutable Default Argument Trap ⭐
> Default values are evaluated once, when the function is defined, not on every call. A mutable default (list, dict) is shared across calls.
```python
def add_item(item, bucket=[]):      # ❌ one list shared by every call
    bucket.append(item)
    return bucket

print(add_item("a"))
print(add_item("b"))

def add_item_safe(item, bucket=None):   # ✅
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket

print(add_item_safe("a"), add_item_safe("b"))
# ['a']
# ['a', 'b']
# ['a'] ['b']
```
---
### 🔹 Returning Multiple Values
```python
def min_max(nums):
    return min(nums), max(nums)   # returns a tuple

low, high = min_max([4, 9, 1])
print(low, high)
# 1 9
```
---
### 🔹 Scope: LEGB Rule ⭐
> Python looks up a name in this order: Local → Enclosing (outer function) → Global (module) → Built-in. Assigning to a name inside a function makes it local unless you declare global or nonlocal.
```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        print(x)          # finds the enclosing x
    inner()

outer()

count = 0
def increment():
    global count          # without this: UnboundLocalError
    count += 1
increment()
print(count)

def counter():
    total = 0
    def add():
        nonlocal total    # modify the enclosing variable
        total += 1
        return total
    return add
c = counter()
print(c(), c())
# enclosing
# 1
# 1 2
```
---
### 🔹 Lambda Functions
> A lambda is a small anonymous function written in one expression: lambda args: expression. Use it for short callbacks (sort keys, map, filter); use def for anything bigger.
```python
square = lambda n: n * n
print(square(5))
print(list(map(lambda n: n * 2, [1, 2, 3])))
print(list(filter(lambda n: n % 2 == 0, range(10))))
from functools import reduce
print(reduce(lambda acc, n: acc + n, [1, 2, 3, 4], 0))
# 25
# [2, 4, 6]
# [0, 2, 4, 6, 8]
# 10
```
---
### 🔹 Functions Are First-Class Objects
```python
def shout(text):
    return text.upper()

def apply(func, value):     # higher-order function: takes a function
    return func(value)

print(apply(shout, "hi"))
actions = {"up": str.upper, "low": str.lower}
print(actions["low"]("PYTHON"))
# HI
# python
```
---
### 🔹 Recursion
```python
def factorial(n):
    return 1 if n <= 1 else n * factorial(n - 1)

print(factorial(5))
import sys
print(sys.getrecursionlimit())   # default limit, RecursionError beyond it
# 120
# 1000
```
---
### 🔹 Type Hints
> Type hints document expected types and enable tools like mypy and IDE autocomplete. Python does not enforce them at runtime.
```python
def total_price(prices: list[float], tax: float = 0.18) -> float:
    return round(sum(prices) * (1 + tax), 2)

print(total_price([100, 200]))
# 354.0
```
---
### 🎯 Interview Questions
- What are *args and **kwargs? ⭐ → *args gathers extra positional arguments into a tuple; **kwargs gathers extra keyword arguments into a dict. Also used to unpack when calling.
- What is the mutable default argument problem? ⭐ → Defaults are created once at definition time, so a list/dict default is shared between calls. Use None and create a new object inside.
- Explain the LEGB rule. → Name lookup order: Local, Enclosing, Global, Built-in.
- Difference between global and nonlocal? → global binds a name to the module-level variable; nonlocal binds it to the nearest enclosing function's variable.
- What is a lambda? Limitations? → An anonymous single-expression function. It can't contain statements (no assignments, loops or multiple lines).
- What does a function return without a return statement? → None.
- Is Python pass-by-value or pass-by-reference? → Neither: it's pass-by-object-reference (call by sharing). The function gets a reference to the same object; mutating a mutable argument is visible outside, rebinding the name is not.
- Are type hints enforced? → No, they're for readability and static tools (mypy, IDEs); Python ignores them at runtime.
### ✍️ Practice Task
- Write a function that accepts any number of numbers and returns their average.
- Show the mutable default bug and fix it.
