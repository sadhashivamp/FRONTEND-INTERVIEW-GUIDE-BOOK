## Closures & Decorators
Decorators are one of the most asked advanced Python topics. They are built on closures: functions that remember variables from where they were created.
---
### 🔹 Closure ⭐
> A closure is an inner function that remembers variables from its enclosing function's scope, even after the outer function has finished running.
```python
def make_multiplier(factor):
    def multiply(n):
        return n * factor      # factor is remembered
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5))
print(double.__closure__[0].cell_contents)
# 10 15
# 2
```
---
### 🔹 Late Binding Trap
```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])            # every lambda sees the final i

funcs = [lambda i=i: i for i in range(3)]   # bind the current value as a default
print([f() for f in funcs])
# [2, 2, 2]
# [0, 1, 2]
```
---
### 🔹 Decorator ⭐
> A decorator is a function that takes another function, wraps it with extra behaviour, and returns the wrapped function, without changing the original's code. @decorator above a def is shorthand for func = decorator(func).
```python
import functools

def log_calls(func):
    @functools.wraps(func)                 # keep the original name and docstring
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}{args}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_calls
def add(a, b):
    return a + b

add(2, 3)
print(add.__name__)
# Calling add(2, 3)
# add returned 5
# add
```
- Without functools.wraps, add.__name__ would be "wrapper"
---
### 🔹 Timing Decorator
```python
import time, functools

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.3f}s")
        return result
    return wrapper

@timer
def build_list(n):
    return [i * i for i in range(n)]

print(len(build_list(100_000)))
# build_list took 0.002s
# 100000
```
---
### 🔹 Decorator With Arguments
> To pass arguments (@retry(times=3)) you need one more level: a function that returns a decorator.
```python
import functools

def retry(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ValueError as e:
                    print(f"attempt {attempt} failed: {e}")
            raise RuntimeError("all retries failed")
        return wrapper
    return decorator

calls = {"n": 0}

@retry(times=3)
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ValueError("network glitch")
    return "success"

print(flaky())
# attempt 1 failed: network glitch
# attempt 2 failed: network glitch
# success
```
---
### 🔹 Built-in Decorators You Should Know
- @property, @classmethod, @staticmethod → class tools
- @functools.lru_cache / @functools.cache → memoize results
- @functools.wraps → preserve metadata in your decorators
- @dataclass → generate class boilerplate
- @abstractmethod → force subclasses to implement a method
```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
print(fib.cache_info().hits > 0)
# 23416728348467685
# True
```
---
### 🔹 Stacking Decorators
```python
def bold(func):
    return lambda: f"<b>{func()}</b>"
def italic(func):
    return lambda: f"<i>{func()}</i>"

@bold
@italic          # applied first (closest to the function)
def hello():
    return "hi"

print(hello())
# <b><i>hi</i></b>
```
---
### 🎯 Interview Questions
- What is a closure? ⭐ → An inner function that keeps access to variables of its enclosing scope after the outer function returns.
- What is a decorator? ⭐ → A callable that takes a function and returns a new function adding behaviour (logging, timing, caching, auth) without modifying the original.
- Why use functools.wraps? → It copies the wrapped function's __name__, __doc__ and other metadata onto the wrapper so debugging and introspection still work.
- How do you write a decorator that takes arguments? → Add an outer function that takes the arguments and returns the actual decorator (three levels of functions).
- In which order are stacked decorators applied? → Bottom-up: the decorator closest to def wraps first, and the top one runs first at call time.
- Real-world uses of decorators? → Logging, timing, caching (lru_cache), retries, authentication checks (Flask @login_required), route registration (@app.get).
- What is the late binding problem in closures? → Closures look up variables when called, not when created, so loop lambdas all see the last value. Fix with a default argument.
### ✍️ Practice Task
- Write a @require_positive decorator that raises ValueError if any argument is negative.
- Write a @cache_results decorator using a dict, then compare with lru_cache.
