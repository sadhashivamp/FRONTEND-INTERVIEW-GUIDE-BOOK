## Strings
Strings hold text and are immutable. Slicing, f-strings and the common methods come up in almost every Python round.
---
### 🔹 String ⭐
> A string (str) is an immutable sequence of Unicode characters, written in single, double or triple quotes. Methods never change the original string; they return a new one.
```python
a = 'single'
b = "double"
c = """triple quotes
can span lines"""
print(len(c.splitlines()))
# 2
```
---
### 🔹 Indexing & Slicing ⭐
> s[start:stop:step] returns a new string from start up to (not including) stop. Negative indexes count from the end.
```python
s = "PYTHON"
s[0], s[-1]  # → ('P', 'N')
s[0:3]  # → 'PYT'
s[2:]  # → 'THON'
s[::-1]  # → 'NOHTYP'
s[::2]  # → 'PTO'
s[10:20]  # → ''
```
- Slicing never raises IndexError, but s[10] does
---
### 🔹 f-strings (Formatted Strings) ⭐
```python
name, score, price = "Chinna", 92.456, 1234567
print(f"{name} scored {score:.1f}%")
print(f"Price: ₹{price:,}")
print(f"{name!r:>10}|")      # repr, right-aligned in 10 chars
print(f"{2 + 3 = }")          # debug format (Python 3.8+)
# Chinna scored 92.5%
# Price: ₹1,234,567
#   'Chinna'|
# 2 + 3 = 5
```
---
### 🔹 Common Methods
```python
s = "  Hello World  "
s.strip()  # → 'Hello World'
s.lower(), s.upper()  # → ('  hello world  ', '  HELLO WORLD  ')
"hello world".title()  # → 'Hello World'
"a,b,c".split(",")  # → ['a', 'b', 'c']
"-".join(["2026", "12", "20"])  # → '2026-12-20'
"banana".replace("a", "o", 2)  # → 'bonona'
"banana".count("a")  # → 3
"banana".find("n"), "banana".find("z")  # → (2, -1)
"data.csv".endswith(".csv")  # → True
"abc123".isalnum(), "123".isdigit()  # → (True, True)
```
- find returns -1 when missing; index raises ValueError
---
### 🔹 Immutability
```python
s = "hello"
try:
    s[0] = "H"
except TypeError as e:
    print("Error:", e)
s = "H" + s[1:]
print(s)
# Error: 'str' object does not support item assignment
# Hello
```
- Building a string in a loop with += creates new strings each time; collect parts in a list and "".join(parts)
---
### 🔹 Escape Characters & Raw Strings
```python
print("Line1\nLine2\tTabbed")
print(r"C:\new\folder")   # raw string: backslashes kept as-is (useful for regex and Windows paths)
# Line1
# Line2	Tabbed
# C:\new\folder
```
---
### 🔹 Membership & Iteration
```python
"py" in "python"  # → True
for ch in "abc":
    print(ch, ord(ch))
# a 97
# b 98
# c 99
```
---
### 🎯 Interview Questions
- Are strings mutable in Python? → No. Every change creates a new string object; s[0] = "x" raises TypeError.
- How do you reverse a string? → s[::-1], or "".join(reversed(s)).
- Difference between find() and index()? → Both return the first position; find returns -1 if not found, index raises ValueError.
- What are f-strings? → String literals prefixed with f where {expressions} are evaluated and formatted inline, e.g. f"{price:,.2f}". Fastest and most readable formatting option.
- Difference between split() and join()? → split breaks a string into a list by a separator; join combines a list of strings into one string with a separator.
- Why is "".join(list) better than += in a loop? → += creates a new string each time (O(n²) worst case); join builds the result once in O(n).
### ✍️ Practice Task
- Check if a sentence is a palindrome ignoring spaces and case.
- Count how many times each word appears in a sentence.
