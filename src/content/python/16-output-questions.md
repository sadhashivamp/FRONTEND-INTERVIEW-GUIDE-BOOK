## Python Output Questions
Tricky snippets interviewers use to test real understanding. Read each one, decide what it prints, then tap Show answer.
---
### ❓ 1. Mutable Default Argument
```python
def add(x, items=[]):
    items.append(x)
    return items

print(add(1))
print(add(2))
# Output: [1]
# Output: [1, 2]
```
> The default list is created once when the function is defined, so both calls share it.
---
### ❓ 2. List Aliasing
```python
a = [1, 2, 3]
b = a
b += [4]
print(a)
# Output: [1, 2, 3, 4]
```
> b = a makes both names point to one list, and += on a list extends it in place.
---
### ❓ 3. Tuple += Surprise
```python
t = (1, 2)
u = t
t += (3,)
print(t, u)
# Output: (1, 2, 3) (1, 2)
```
> Tuples are immutable, so += builds a new tuple and rebinds t; u still points to the old one.
---
### ❓ 4. Integer Division
```python
print(7 // 2, -7 // 2, 7 % -3)
# Output: 3 -4 -2
```
> // floors towards negative infinity, and the result of % takes the sign of the divisor.
---
### ❓ 5. Late Binding in Lambdas
```python
funcs = [lambda: i * 10 for i in range(3)]
print([f() for f in funcs])
# Output: [20, 20, 20]
```
> Each lambda looks up i when it's called, after the loop has finished with i = 2.
---
### ❓ 6. or Returns a Value
```python
print(0 or "" or [] or "end")
print(1 and 2 and 3)
# Output: end
# Output: 3
```
> or returns the first truthy value (or the last one); and returns the first falsy value (or the last one).
---
### ❓ 7. is vs ==
```python
a = [1]
b = [1]
print(a == b, a is b, None is None)
# Output: True False True
```
> Equal contents, different objects; None is a singleton.
---
### ❓ 8. Shared Inner Lists
```python
grid = [[0] * 2] * 2
grid[0][0] = 5
print(grid)
# Output: [[5, 0], [5, 0]]
```
> Multiplying the outer list repeats a reference to the same inner list.
---
### ❓ 9. Dictionary Key Collision
```python
d = {1: "int", 1.0: "float", True: "bool"}
print(d)
# Output: {1: 'bool'}
```
> 1, 1.0 and True are equal and hash the same, so they are one key. The first key object is kept and the last value wins.
---
### ❓ 10. Generator Exhaustion
```python
gen = (n * 2 for n in range(3))
print(list(gen))
print(list(gen))
# Output: [0, 2, 4]
# Output: []
```
> A generator can be iterated only once.
---
### ❓ 11. Closure and nonlocal
```python
def outer():
    count = 0
    def inner():
        nonlocal count
        count += 1
        return count
    return inner

f = outer()
f(); f()
print(f())
# Output: 3
```
> The closure keeps the same count between calls.
---
### ❓ 12. Class Attribute Shared
```python
class Cart:
    items = []
    def add(self, x):
        self.items.append(x)

a, b = Cart(), Cart()
a.add("pen")
print(b.items)
# Output: ['pen']
```
> items is a class attribute, so every instance shares the same list.
---
### ❓ 13. String Methods Don't Mutate
```python
s = "hello"
s.upper()
print(s, s.upper())
# Output: hello HELLO
```
> Strings are immutable; upper() returns a new string that the first call threw away.
---
### ❓ 14. finally Overrides return
```python
def f():
    try:
        return "try"
    finally:
        return "finally"

print(f())
# Output: finally
```
> finally always runs, and a return inside it replaces the earlier return value (newer Pythons warn about this pattern).
---
### ❓ 15. Slicing Beyond the End
```python
nums = [1, 2, 3]
print(nums[1:10], nums[-10:2], nums[::-2])
# Output: [2, 3] [1, 2] [3, 1]
```
> Slices clamp to valid bounds instead of raising IndexError.
---
### ❓ 16. Sorting Returns None
```python
nums = [3, 1, 2]
result = nums.sort()
print(result, nums)
# Output: None [1, 2, 3]
```
> list.sort() sorts in place and returns None; use sorted() for a new list.
---
### ❓ 17. Chained Comparison
```python
print(1 < 3 > 2, 3 > 2 > 1 == 1, (3 > 2) > 1)
# Output: True True False
```
> a < b > c means a < b and b > c. But (3 > 2) > 1 is True > 1, which is 1 > 1 = False.
---
### ❓ 18. Variable Scope Error
```python
x = 10
def show():
    try:
        print(x)
        x = 20
    except UnboundLocalError:
        print("UnboundLocalError")

show()
# Output: UnboundLocalError
```
> Because x is assigned inside the function, Python treats x as local everywhere in it, so reading it before the assignment fails.
---
### ✍️ Practice Task
- Explain each answer out loud in one sentence, then change one line in each snippet and predict the new output.
