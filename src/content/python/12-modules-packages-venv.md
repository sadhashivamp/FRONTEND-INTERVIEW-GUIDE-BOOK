## Modules, Packages & Virtual Environments
Real projects are split into files and depend on third-party libraries. Know how imports work, what __name__ == "__main__" means, and why every project needs a virtual environment.
---
### 🔹 Module & Package ⭐
> A module is a single .py file containing Python code. A package is a folder of modules (usually with an __init__.py file) that can be imported as a group. A library is a collection of packages, like pandas.
```text
my_app/
  main.py
  utils/
    __init__.py
    math_tools.py      # def add(a, b): ...
    text_tools.py
```
---
### 🔹 Import Styles
```python
import math                          # use as math.sqrt
from math import sqrt, pi            # import specific names
import numpy as np                   # alias
from collections import Counter

print(math.sqrt(16), sqrt(25), round(pi, 2))
print(np.__name__)
# 4.0 5.0 3.14
# numpy
```
- Avoid from module import * (unclear where names come from, may overwrite yours)
- Absolute imports (from utils.math_tools import add) are clearer than relative ones (from .math_tools import add)
---
### 🔹 if __name__ == "__main__" ⭐
> Every module has a __name__ variable. When you run a file directly, __name__ is "__main__"; when it is imported, __name__ is the module's name. This guard lets a file be both a reusable module and a runnable script.
```py
# math_tools.py
def add(a, b):
    return a + b

if __name__ == "__main__":
    # runs only with: python math_tools.py
    # does NOT run on: import math_tools
    print(add(2, 3))
```
---
### 🔹 How Python Finds Modules
- Search order: the current script's folder → PYTHONPATH → standard library → site-packages (installed packages)
- The list is in sys.path; a module is executed once and cached in sys.modules on first import
- Naming your file random.py or pandas.py shadows the real module, a classic bug
---
### 🔹 pip & Packages
```bash
pip install pandas              # install
pip install "numpy>=2.0"        # with a version rule
pip list                        # what's installed
pip freeze > requirements.txt   # save exact versions
pip install -r requirements.txt # recreate on another machine
pip uninstall requests
```
---
### 🔹 Virtual Environments ⭐
> A virtual environment is an isolated folder with its own Python interpreter and installed packages, so each project can use different library versions without conflicts.
```bash
python3 -m venv .venv            # create
source .venv/bin/activate        # activate (macOS/Linux)
.venv\Scripts\activate           # activate (Windows)
pip install pandas numpy         # installs only inside .venv
deactivate
```
- Add .venv/ to .gitignore; commit requirements.txt (or pyproject.toml)
- Other tools: conda (popular for data science), poetry and uv (dependency management)
---
### 🔹 Useful Built-in Modules
| Module | Used for |
| os, sys | Environment variables, paths, arguments |
| pathlib | File paths |
| math, statistics, random | Numbers and stats |
| datetime | Dates and times |
| json, csv | Data files |
| re | Regular expressions |
| collections, itertools, functools | Data structures and functional tools |
| logging | Application logs |
| unittest | Testing (pytest is the popular third-party choice) |
---
### 🔹 Environment Variables
```python
import os
os.environ["APP_MODE"] = "dev"
print(os.getenv("APP_MODE"), os.getenv("MISSING_KEY", "default"))
# dev default
```
- Keep secrets (API keys, DB passwords) in environment variables or a .env file loaded with python-dotenv, never in code
---
### 🎯 Interview Questions
- Difference between a module, a package and a library? → A module is one .py file; a package is a folder of modules; a library is a collection of packages distributed together.
- What does if __name__ == "__main__" do? ⭐ → Runs the block only when the file is executed directly, not when it is imported.
- What is a virtual environment and why use it? ⭐ → An isolated Python + packages per project so dependency versions don't clash between projects.
- What is requirements.txt? → A list of packages and versions (pip freeze) used to reproduce the environment with pip install -r.
- What is __init__.py? → A file that marks a folder as a regular package and can run package setup or expose names. Python 3.3+ also supports namespace packages without it.
- What happens when you import a module twice? → It runs only the first time; later imports reuse the cached object from sys.modules.
### ✍️ Practice Task
- Create a project with a venv, install pandas, and save requirements.txt.
- Split a script into a utils package and import from it in main.py.
