## Python Introduction & Setup
Python is the main language for data analysis, machine learning, automation and backend work. It reads almost like English, which makes it the easiest place to start.
---
### 🔹 Python ⭐
> Python is a high-level, interpreted, dynamically typed, general-purpose programming language known for its simple, readable syntax. It supports procedural, object-oriented and functional styles and has a huge library ecosystem (NumPy, Pandas, scikit-learn, Django, FastAPI).
---
### 🔹 Key Features
- Interpreted → code runs line by line through the Python interpreter (no separate compile step for you)
- Dynamically typed → you don't declare types; a variable can hold any type
- Strongly typed → no silent type mixing: "1" + 1 raises TypeError
- Indentation defines code blocks (no curly braces)
- Everything is an object (numbers, functions, classes)
- Batteries included → a rich standard library
---
### 🔹 How Python Runs Your Code
> CPython (the standard interpreter) compiles your .py file into bytecode (.pyc), then the Python Virtual Machine executes that bytecode. This is why Python is called interpreted even though there is a compile-to-bytecode step.
```text
hello.py  →  compiler  →  bytecode (.pyc)  →  Python Virtual Machine  →  output
```
---
### 🔹 First Program
```python
print("Hello, Chinna!")
name = "Python"
print(f"Welcome to {name}")
# Hello, Chinna!
# Welcome to Python
```
---
### 🔹 Indentation ⭐
> Python uses indentation (4 spaces by convention) to mark blocks of code. Wrong indentation is a syntax error, not just a style issue.
```python
age = 20
if age >= 18:
    print("Adult")      # inside the if block
    print("Can vote")
print("Done")           # outside the block
# Adult
# Can vote
# Done
```
---
### 🔹 Comments & Docstrings
```python
# single-line comment

def area(r):
    """Return the area of a circle with radius r."""  # docstring
    return 3.14159 * r * r

print(area.__doc__)
# Return the area of a circle with radius r.
```
---
### 🔹 Input and Output
```py
name = input("Enter your name: ")   # input() always returns a string
age = int(input("Enter age: "))     # convert when you need a number
print("Hi", name, "you are", age)
print("a", "b", "c", sep="-", end="!\n")  # a-b-c!
```
---
### 🔹 Where Python Is Used
- Data analysis and visualisation → NumPy, Pandas, Matplotlib
- Machine learning and AI → scikit-learn, TensorFlow, PyTorch
- Web backends and APIs → Django, Flask, FastAPI
- Automation and scripting → files, Excel, web scraping, testing
---
### 🔹 Running Python
- Interactive shell → type python3 in the terminal (REPL)
- Script → python3 app.py
- Jupyter Notebook / Google Colab → cells of code with output, the standard for data work
- IDEs → VS Code (Python extension), PyCharm
---
### 🎯 Interview Questions
- What is Python? What are its key features? → A high-level, interpreted, dynamically typed, general-purpose language with readable syntax, multiple paradigms and a large standard library.
- Is Python compiled or interpreted? → Both in a sense: CPython compiles source to bytecode, which the Python Virtual Machine interprets. We call it interpreted because there is no separate build step.
- What does dynamically typed mean? Is Python strongly typed? → Types are checked at runtime and variables can be rebound to any type. It is also strongly typed: it won't silently convert "1" + 1.
- Why is indentation important in Python? → It defines code blocks; incorrect indentation causes IndentationError.
- What is a docstring? → A string literal as the first statement of a module, function or class, stored in __doc__ and used by help().
- What is PEP 8? → The official style guide: 4-space indentation, snake_case names, line length, import order and spacing rules.
### ✍️ Practice Task
- Install Python 3 and VS Code, run a script that prints your name and age.
- Open Google Colab and run the same code in a notebook cell.
