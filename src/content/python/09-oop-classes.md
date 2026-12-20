## OOP: Classes & Objects
Object-oriented programming groups data and behaviour together. Know self, __init__, class vs instance attributes, and the three method types.
---
### 🔹 Class and Object ⭐
> A class is a blueprint that defines attributes (data) and methods (functions) for a type of object. An object (instance) is a concrete thing created from a class, with its own attribute values.
```python
class Student:
    school = "PPS Academy"          # class attribute: shared by all instances

    def __init__(self, name, marks):
        self.name = name            # instance attributes: unique per object
        self.marks = marks

    def is_pass(self):
        return self.marks >= 40

s1 = Student("Chinna", 85)
s2 = Student("Ravi", 35)
print(s1.name, s1.is_pass(), s2.is_pass())
print(s1.school, Student.school)
# Chinna True False
# PPS Academy PPS Academy
```
---
### 🔹 self and __init__ ⭐
> self is the first parameter of instance methods; it refers to the object the method is called on (s1.is_pass() is Student.is_pass(s1)). __init__ is the initializer that runs right after the object is created to set its attributes. It is not technically the constructor; __new__ creates the object.
---
### 🔹 Class vs Instance Attributes ⭐
```python
class Counter:
    total = 0                  # shared
    def __init__(self):
        Counter.total += 1
        self.items = []        # per instance

a, b = Counter(), Counter()
a.items.append(1)
print(Counter.total, a.items, b.items)

class Bad:
    items = []                 # ❌ mutable class attribute shared by all objects
x, y = Bad(), Bad()
x.items.append("oops")
print(y.items)
# 2 [1] []
# ['oops']
```
---
### 🔹 Instance, Class & Static Methods ⭐
```python
class Pizza:
    base_price = 200

    def __init__(self, toppings):
        self.toppings = toppings

    def price(self):                    # instance method: uses self
        return self.base_price + 50 * len(self.toppings)

    @classmethod
    def margherita(cls):                # class method: gets the class, often a factory
        return cls(["cheese"])

    @staticmethod
    def is_veg(topping):                # static method: no self/cls, just grouped here
        return topping not in {"chicken", "pepperoni"}

p = Pizza.margherita()
print(p.toppings, p.price(), Pizza.is_veg("chicken"))
# ['cheese'] 250 False
```
| Method | First argument | Can access | Typical use |
| Instance | self | Object + class data | Normal behaviour |
| @classmethod | cls | Class data | Factory / alternative constructors |
| @staticmethod | none | Nothing automatically | Utility related to the class |
---
### 🔹 Encapsulation & "Private" Attributes
> Python has no true private members. By convention _name means "internal, don't touch"; __name triggers name mangling (_ClassName__name) to avoid accidental overrides in subclasses.
```python
class Account:
    def __init__(self, balance):
        self._balance = balance        # internal by convention
        self.__pin = 1234              # name-mangled

acc = Account(500)
print(acc._balance)
print(hasattr(acc, "__pin"), hasattr(acc, "_Account__pin"))
# 500
# False True
```
---
### 🔹 @property (Getters & Setters)
```python
class Product:
    def __init__(self, price):
        self.price = price             # goes through the setter

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price can't be negative")
        self._price = value

    @property
    def price_with_tax(self):          # computed, read-only
        return round(self._price * 1.18, 2)

p = Product(100)
print(p.price, p.price_with_tax)
try:
    p.price = -5
except ValueError as e:
    print("Error:", e)
# 100 118.0
# Error: price can't be negative
```
---
### 🔹 Four Pillars of OOP
- Encapsulation → bundle data and methods; hide internals (_attr, @property)
- Abstraction → expose what an object does, hide how (abstract base classes)
- Inheritance → a class reuses and extends another class
- Polymorphism → the same method name behaves differently per class (next topic)
---
### 🔹 dataclasses (Less Boilerplate)
```python
from dataclasses import dataclass, field

@dataclass
class Order:
    id: int
    amount: float
    items: list = field(default_factory=list)

o = Order(101, 2500.0)
print(o, o == Order(101, 2500.0))
# Order(id=101, amount=2500.0, items=[]) True
```
- @dataclass generates __init__, __repr__ and __eq__; frozen=True makes instances immutable
---
### 🎯 Interview Questions
- What is the difference between a class and an object? → A class is a blueprint; an object is an instance built from it with its own data.
- What is self? ⭐ → A reference to the current instance, passed automatically as the first argument of instance methods.
- Is __init__ a constructor? → It's the initializer; __new__ creates the instance and __init__ sets it up.
- Class attribute vs instance attribute? ⭐ → Class attributes are shared by all instances; instance attributes belong to one object. Mutable class attributes are a common bug.
- Difference between @classmethod and @staticmethod? ⭐ → A classmethod receives the class (cls) and is used for factories; a staticmethod receives nothing implicit and is a plain function inside the class namespace.
- Does Python have private variables? → No real private members; _name is a convention and __name uses name mangling.
- What is @property used for? → Accessing methods like attributes, for validation in setters and computed read-only values, without changing the public API.
- What does @dataclass do? → Auto-generates __init__, __repr__, __eq__ (and more) from type-annotated fields.
### ✍️ Practice Task
- Create a BankAccount class with deposit, withdraw (no negative balance) and a balance property.
- Add a classmethod from_string("Chinna,5000") factory.
