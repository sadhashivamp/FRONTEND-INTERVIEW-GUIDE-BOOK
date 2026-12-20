## OOP: Inheritance, Polymorphism & Dunder Methods
Inheritance lets classes reuse code; dunder (double underscore) methods let your objects work with built-in syntax like print, ==, len and +.
---
### 🔹 Inheritance ⭐
> Inheritance lets a child class reuse and extend the attributes and methods of a parent class. super() calls the parent's version of a method.
```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def details(self):
        return f"{self.name}: ₹{self.salary:,}"

class Manager(Employee):
    def __init__(self, name, salary, team_size):
        super().__init__(name, salary)     # reuse the parent's setup
        self.team_size = team_size

    def details(self):                      # method overriding
        return super().details() + f", team of {self.team_size}"

m = Manager("Ravi", 120000, 5)
print(m.details())
print(isinstance(m, Employee), issubclass(Manager, Employee))
# Ravi: ₹120,000, team of 5
# True True
```
---
### 🔹 Types of Inheritance
- Single → B(A)
- Multilevel → C(B), B(A)
- Hierarchical → B(A), C(A)
- Multiple → C(A, B), a class with more than one parent
---
### 🔹 Multiple Inheritance & MRO ⭐
> The Method Resolution Order (MRO) is the order Python searches classes for a method. It uses the C3 linearization: child first, then parents left to right, each class only once. This solves the "diamond problem".
```python
class A:
    def hello(self): return "A"
class B(A):
    def hello(self): return "B"
class C(A):
    def hello(self): return "C"
class D(B, C):
    pass

print(D().hello())
print([cls.__name__ for cls in D.__mro__])
# B
# ['D', 'B', 'C', 'A', 'object']
```
---
### 🔹 Polymorphism ⭐
> Polymorphism means one interface, many forms: different classes provide the same method name, and code can call it without knowing the exact type. Python relies on duck typing: if it has the method, it works.
```python
class Dog:
    def speak(self): return "Woof"
class Cat:
    def speak(self): return "Meow"
class Robot:                 # not related by inheritance at all
    def speak(self): return "Beep"

for thing in (Dog(), Cat(), Robot()):
    print(thing.speak())
# Woof
# Meow
# Beep
```
- Python has no method overloading by signature; the last definition wins. Use default arguments or *args instead
---
### 🔹 Abstract Base Classes (Abstraction)
```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, side): self.side = side
    def area(self): return self.side ** 2

print(Square(4).area())
try:
    Shape()
except TypeError as e:
    print("TypeError:", e)
# 16
# TypeError: Can't instantiate abstract class Shape without an implementation for abstract method 'area'
```
---
### 🔹 Dunder (Magic) Methods ⭐
> Dunder methods like __str__, __len__ and __add__ are special hooks Python calls for built-in operations. Defining them makes your objects behave like built-in types.
```python
class Money:
    def __init__(self, amount):
        self.amount = amount
    def __repr__(self):                 # for developers / debugging
        return f"Money({self.amount})"
    def __str__(self):                  # for print() and str()
        return f"₹{self.amount}"
    def __add__(self, other):           # +
        return Money(self.amount + other.amount)
    def __eq__(self, other):            # ==
        return isinstance(other, Money) and self.amount == other.amount
    def __lt__(self, other):            # <, lets sorted() work
        return self.amount < other.amount
    def __bool__(self):
        return self.amount != 0

a, b = Money(100), Money(250)
print(a + b, repr(a), a == Money(100), sorted([b, a]), bool(Money(0)))
# ₹350 Money(100) True [Money(100), Money(250)] False
```
- If you define __eq__, also define __hash__ (or the object becomes unhashable)
---
### 🔹 Container Dunders
```python
class Playlist:
    def __init__(self, songs): self.songs = songs
    def __len__(self): return len(self.songs)
    def __getitem__(self, i): return self.songs[i]      # indexing, slicing and for loops
    def __contains__(self, song): return song in self.songs

p = Playlist(["Song A", "Song B", "Song C"])
print(len(p), p[0], p[-2:], "Song B" in p)
for song in p:
    print(song)
# 3 Song A ['Song B', 'Song C'] True
# Song A
# Song B
# Song C
```
---
### 🔹 __str__ vs __repr__
| | __str__ | __repr__ |
| Used by | print(), str(), f-strings | repr(), the REPL, containers |
| Audience | End users | Developers |
| Goal | Readable | Unambiguous, ideally valid Python |
| Fallback | Uses __repr__ if missing | Default <Class object at 0x...> |
---
### 🔹 Composition vs Inheritance
> Inheritance models "is-a" (Manager is an Employee). Composition models "has-a" (Car has an Engine) by storing other objects as attributes. Prefer composition when classes aren't truly a specialised version of each other.
```python
class Engine:
    def start(self): return "engine started"

class Car:
    def __init__(self):
        self.engine = Engine()      # has-a
    def start(self):
        return self.engine.start()

print(Car().start())
# engine started
```
---
### 🎯 Interview Questions
- What is inheritance? What does super() do? → A child class reusing a parent's attributes and methods. super() calls the next class in the MRO, usually the parent's method.
- What is MRO? ⭐ → Method Resolution Order: the C3-linearized order Python searches classes for attributes, visible in Class.__mro__.
- Does Python support multiple inheritance? → Yes; the MRO decides which parent's method wins and avoids duplicates in diamond shapes.
- What is polymorphism / duck typing? → Different types answering the same method call. Duck typing means Python cares about the methods an object has, not its class.
- Does Python support method overloading? → Not by signature; a later def replaces the earlier one. Use default arguments, *args or functools.singledispatch.
- Difference between __str__ and __repr__? ⭐ → __str__ is the readable form for users; __repr__ is the unambiguous form for developers and the fallback.
- What are dunder methods? → Special methods (__init__, __len__, __add__, __eq__...) that Python calls for built-in syntax and functions.
- What is an abstract class? → A class inheriting from ABC with @abstractmethod methods; it can't be instantiated until subclasses implement them.
### ✍️ Practice Task
- Build Shape → Circle/Rectangle with area() and __str__, and sort shapes by area using __lt__.
- Create a Vector class supporting +, == and len().
