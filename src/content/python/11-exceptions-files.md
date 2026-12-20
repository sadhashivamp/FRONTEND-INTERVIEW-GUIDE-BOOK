## Exceptions, Files & Context Managers
Real programs fail: missing files, bad input, network errors. Handle exceptions cleanly and always close files and connections with `with`.
---
### 🔹 Exception ⭐
> An exception is an error raised while the program runs (ZeroDivisionError, KeyError, ValueError...). If it isn't handled, the program stops and prints a traceback. try/except lets you catch it and recover.
```python
def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Can't divide by zero")
        return None
    except TypeError as e:
        print("Bad types:", e)
        return None
    else:
        print("No error")          # runs only if no exception happened
        return result
    finally:
        print("Always runs")       # cleanup: runs no matter what

print(safe_divide(10, 2))
print(safe_divide(10, 0))
# No error
# Always runs
# 5.0
# Can't divide by zero
# Always runs
# None
```
---
### 🔹 Common Built-in Exceptions
| Exception | When |
| ValueError | Right type, wrong value: int("abc") |
| TypeError | Wrong type: "1" + 1 |
| KeyError | Missing dict key |
| IndexError | List index out of range |
| AttributeError | Object has no such attribute |
| FileNotFoundError | File doesn't exist |
| ZeroDivisionError | Divide by zero |
| ImportError / ModuleNotFoundError | Import fails |
---
### 🔹 Raising Exceptions & Custom Exceptions
```python
class InsufficientFundsError(Exception):
    """Raised when a withdrawal is larger than the balance."""

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount > balance:
        raise InsufficientFundsError(f"balance {balance} < {amount}")
    return balance - amount

for amt in (100, -5, 900):
    try:
        print(withdraw(500, amt))
    except (ValueError, InsufficientFundsError) as e:
        print(type(e).__name__, "-", e)
# 400
# ValueError - amount must be positive
# InsufficientFundsError - balance 500 < 900
```
---
### 🔹 Best Practices
- Catch specific exceptions; avoid bare except: (it also catches KeyboardInterrupt and hides bugs)
- Keep the try block small, only around the line that can fail
- Re-raise with raise (no argument) after logging if you can't handle it
- Chain errors with raise NewError(...) from e to keep the original cause
- EAFP ("easier to ask forgiveness than permission") is the Pythonic style: try it and handle the exception, instead of checking everything first
---
### 🔹 Reading & Writing Files ⭐
```python
with open("notes.txt", "w", encoding="utf-8") as f:     # "w" overwrites, "a" appends
    f.write("line 1\n")
    f.writelines(["line 2\n", "line 3\n"])

with open("notes.txt", encoding="utf-8") as f:          # "r" is the default mode
    for line in f:                                       # memory-friendly: one line at a time
        print(line.strip())

with open("notes.txt") as f:
    print(f.read().splitlines())
# line 1
# line 2
# line 3
# ['line 1', 'line 2', 'line 3']
```
| Mode | Meaning |
| r | Read (default); error if missing |
| w | Write; creates or overwrites |
| a | Append to the end |
| x | Create; error if it exists |
| b | Binary (rb, wb) for images, PDFs |
| + | Read and write (r+) |
---
### 🔹 Context Manager (with) ⭐
> A context manager sets something up and guarantees cleanup when the with block ends, even if an exception occurs. Files, locks, database connections and transactions all use it. It works through __enter__ and __exit__.
```python
class Timer:
    def __enter__(self):
        print("start")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("stop", "(error)" if exc_type else "")
        return False            # don't swallow exceptions

with Timer():
    print("working")

from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>")
    yield
    print(f"</{name}>")

with tag("div"):
    print("content")
# start
# working
# stop 
# <div>
# content
# </div>
```
---
### 🔹 JSON and CSV Files
```python
import json, csv

data = {"name": "Chinna", "skills": ["React", "Python"]}
with open("user.json", "w") as f:
    json.dump(data, f, indent=2)
with open("user.json") as f:
    print(json.load(f)["skills"])
print(json.dumps({"ok": True, "n": None}))     # Python → JSON string

with open("scores.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerows([["name", "score"], ["Ravi", 90], ["Anita", 85]])
with open("scores.csv") as f:
    for row in csv.DictReader(f):
        print(row["name"], row["score"])
# ['React', 'Python']
# {"ok": true, "n": null}
# Ravi 90
# Anita 85
```
---
### 🔹 Paths with pathlib
```python
from pathlib import Path

p = Path("data") / "reports" / "2026.csv"
print(p.name, p.suffix, p.stem, p.parent)
print(Path("notes.txt").exists())
# 2026.csv .csv 2026 data/reports
# True
```
---
### 🎯 Interview Questions
- What are try, except, else and finally? ⭐ → try holds risky code; except handles specific errors; else runs if nothing was raised; finally always runs for cleanup.
- Why avoid a bare except? → It catches everything, including KeyboardInterrupt and SystemExit, and hides real bugs. Catch specific exceptions (or Exception at most).
- How do you create a custom exception? → Subclass Exception (class MyError(Exception): ...) and raise it with a message.
- What is a context manager? ⭐ → An object with __enter__/__exit__ used in a with statement to guarantee setup and cleanup, e.g. closing files even if an error happens.
- Why use `with open(...)` instead of open() and close()? → The file is closed automatically even when an exception occurs.
- Difference between "w" and "a" modes? → "w" truncates or creates the file; "a" appends to the end.
- What is EAFP vs LBYL? → EAFP: try and catch exceptions (Pythonic). LBYL: "look before you leap", check conditions first.
### ✍️ Practice Task
- Read a CSV of expenses, skip bad rows with a try/except, and print the total.
- Write a context manager that prints how long a block took.
