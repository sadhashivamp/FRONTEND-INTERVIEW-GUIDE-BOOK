## Operators & Control Flow
Operators combine values; if, for and while decide what runs. Know the difference between == and is, and how for-else works.
---
### 🔹 Operators
| Type | Operators |
| Arithmetic | + - * / // % ** |
| Comparison | == != > < >= <= |
| Logical | and or not |
| Identity | is, is not |
| Membership | in, not in |
| Assignment | = += -= *= /= //= **= := (walrus) |
| Bitwise | & (and), the pipe symbol (or), ^ (xor), ~, <<, >> |
---
### 🔹 == vs is ⭐
> == compares values (calls __eq__). is compares identity: whether both names point to the exact same object in memory.
```python
a = [1, 2, 3]
b = [1, 2, 3]
c = a
a == b  # → True
a is b  # → False
a is c  # → True
```
- Use is only for singletons: None, True, False
- Small ints (-5 to 256) and some strings are cached, so `is` can look like it works for them; never rely on that
---
### 🔹 Logical Operators Return Values
> and / or return one of their operands, not just True/False. or returns the first truthy value; and returns the first falsy value (or the last one).
```python
"" or "default"  # → 'default'
0 or None or 5  # → 5
3 and 0  # → 0
3 and "yes"  # → 'yes'
not []  # → True
```
- Common pattern: name = user_name or "Guest"
---
### 🔹 Chained Comparisons
```python
x = 15
10 < x < 20  # → True
1 == 1 == 1  # → True
```
---
### 🔹 if / elif / else
```python
marks = 82
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
else:
    grade = "C"
print(grade)

status = "pass" if marks >= 40 else "fail"   # ternary (conditional expression)
print(status)
# B
# pass
```
---
### 🔹 match-case (Python 3.10+)
```python
def http_status(code):
    match code:
        case 200 | 201:
            return "OK"
        case 404:
            return "Not Found"
        case _:
            return "Other"

print(http_status(201), http_status(500))
# OK Other
```
---
### 🔹 for Loops ⭐
```python
for i in range(3):              # 0, 1, 2
    print("i =", i)

fruits = ["apple", "mango"]
for index, fruit in enumerate(fruits, start=1):
    print(index, fruit)

names, ages = ["A", "B"], [25, 30]
for name, age in zip(names, ages):
    print(name, age)
# i = 0
# i = 1
# i = 2
# 1 apple
# 2 mango
# A 25
# B 30
```
- range(start, stop, step) → stop is excluded: list(range(2, 10, 3)) is [2, 5, 8]
---
### 🔹 while, break, continue
```python
n = 0
while True:
    n += 1
    if n % 2 == 0:
        continue    # skip even numbers
    if n > 7:
        break       # stop the loop
    print(n, end=" ")
print()
# 1 3 5 7 
```
---
### 🔹 for-else / while-else ⭐
> The else block of a loop runs only if the loop finished without hitting break. Useful for search loops.
```python
def find(nums, target):
    for n in nums:
        if n == target:
            print("found", n)
            break
    else:
        print("not found")

find([1, 2, 3], 2)
find([1, 2, 3], 9)
# found 2
# not found
```
---
### 🔹 Walrus Operator := (3.8+)
```python
data = [1, 2, 3, 4, 5, 6]
if (count := len(data)) > 5:
    print(f"Too many items: {count}")
# Too many items: 6
```
---
### 🔹 pass
> pass is a placeholder statement that does nothing; use it where code is required syntactically but you have nothing to write yet.
```python
def todo():
    pass
```
---
### 🎯 Interview Questions
- Difference between == and is? ⭐ → == checks equal values; is checks if two names refer to the same object.
- What does `x or y` return? → x if x is truthy, otherwise y. It returns the operand itself, not a bool.
- What is the else clause on a loop? → It runs when the loop ends normally (no break), handy for "search and report not found".
- Difference between break, continue and pass? → break exits the loop, continue skips to the next iteration, pass does nothing (placeholder).
- What is the walrus operator? → := assigns a value inside an expression, e.g. while (line := f.readline()).
- Does Python have a switch statement? → Since 3.10 it has match-case (structural pattern matching); before that, if/elif or a dict of functions.
### ✍️ Practice Task
- Print FizzBuzz for 1 to 30.
- Write a loop that finds the first prime above 100 and uses for-else.
