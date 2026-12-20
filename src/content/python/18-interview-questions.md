## Top Python Interview Questions
The most asked Python questions for developer, data analyst and ML roles, with short answers. Say your answer first, then tap Show answer.
---
### 🎯 Interview Questions
- What are the key features of Python? ⭐ → Interpreted, dynamically and strongly typed, readable indentation-based syntax, multi-paradigm (procedural, OOP, functional), huge standard library and ecosystem.
- Difference between list and tuple? ⭐ → Lists are mutable with many methods; tuples are immutable, hashable (if items are), lighter and used for fixed data or dict keys.
- Mutable vs immutable types? ⭐ → Mutable: list, dict, set, most objects. Immutable: int, float, str, tuple, bool, frozenset.
- What are *args and **kwargs? ⭐ → *args collects extra positional arguments as a tuple; **kwargs collects extra keyword arguments as a dict.
- What is the difference between == and is? ⭐ → == compares values; is compares object identity.
- What is a decorator? ⭐ → A function that wraps another function to add behaviour (logging, caching, auth) without changing its code, applied with @.
- What is a generator and why use it? ⭐ → A function using yield that produces values lazily, one at a time, saving memory for large or infinite data.
- Shallow copy vs deep copy? ⭐ → Shallow copies the outer container and shares inner objects; deep copies everything recursively.
- What is the GIL? ⭐ → CPython's Global Interpreter Lock lets one thread run Python bytecode at a time; use multiprocessing for CPU-bound work, threads/asyncio for I/O-bound work.
- What is a list comprehension? → A concise way to build a list: [expr for item in iterable if condition].
- What is the mutable default argument problem? → Default values are created once at definition, so a list default is shared between calls. Use None and create inside.
- What is a lambda function? → A one-expression anonymous function, mainly for short callbacks like sort keys.
- Explain the LEGB rule. → Variable lookup order: Local, Enclosing, Global, Built-in.
- Difference between @staticmethod and @classmethod? → classmethod gets the class (cls) and is used for factories; staticmethod gets nothing implicit.
- What is self? → The instance a method is called on, passed automatically as the first argument.
- What is __init__? → The initializer that sets up a new object's attributes after __new__ creates it.
- __str__ vs __repr__? → __str__ is the user-friendly string; __repr__ is the unambiguous developer string and the fallback.
- What is MRO? → Method Resolution Order, the C3-linearized order Python searches parent classes in multiple inheritance (Class.__mro__).
- How does Python manage memory? → Private heap, reference counting, and a cyclic garbage collector for reference cycles.
- What is pickling? → Serializing Python objects to bytes with pickle (and unpickling back). Never unpickle untrusted data.
- Difference between remove(), pop() and del? → remove by value, pop by index (returns the item), del by index or slice (or deletes a name).
- What does if __name__ == "__main__" do? → Runs code only when the file is executed directly, not when imported.
- What are iterators and iterables? → Iterables can return an iterator (__iter__); iterators produce values with __next__ and raise StopIteration at the end.
- Difference between append() and extend()? → append adds one item (even a list); extend adds each item of an iterable.
- What is a virtual environment? → An isolated Python installation per project so package versions don't conflict.
- How do you handle exceptions? → try/except for specific errors, else for the no-error path, finally for cleanup, raise for custom errors.
- What is a context manager? → An object with __enter__/__exit__ used with `with` to guarantee setup and cleanup.
- What is duck typing? → Using an object based on the methods it has rather than its class: "if it quacks like a duck".
- How is Python pass-by? → Pass-by-object-reference: functions receive references to the same objects; mutations are visible, rebinding isn't.
- Difference between Python 2 and 3? → Python 3: print is a function, / is true division, str is Unicode by default, and Python 2 is end-of-life.
- How do you reverse a list? → nums[::-1] (new list), nums.reverse() (in place) or reversed(nums) (iterator).
- How do you merge two dictionaries? → {**a, **b} or a | b (3.9+); on conflicts the right side wins.
- What are dataclasses? → Classes decorated with @dataclass that auto-generate __init__, __repr__ and __eq__ from annotated fields.
- How do you make Python code faster? → Use built-ins and comprehensions, the right data structures (set/dict lookups), NumPy/Pandas vectorization, caching (lru_cache), multiprocessing for CPU work, and profile first (cProfile).
### ✍️ Practice Task
- Answer all questions out loud without looking, and write code for the five starred ones.
