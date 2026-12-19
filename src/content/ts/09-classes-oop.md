## Classes & OOP in TypeScript
TypeScript adds types and access control to JavaScript classes, which makes object-oriented code safer and easier to understand.
---
### 🔹 Class with Types
> In TypeScript, class properties must be declared with their types, and the constructor parameters are typed too.
```ts
class User {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  greet(): string {
    return "Hi " + this.name;
  }
}
```
---
### 🔹 Access Modifiers ⭐
> Access modifiers control where a class member can be used: public (anywhere, default), private (only inside this class), protected (inside this class and its child classes).
```ts
class BankAccount {
  public owner: string;
  private balance: number;
  protected bankName = "SBI";
  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }
  getBalance() { return this.balance; }
}
const acc = new BankAccount("A", 100);
acc.balance; // ❌ Error: private
```
- Note: private is only checked by TypeScript. JavaScript #private fields are private at runtime too.
---
### 🔹 Parameter Properties (Shortcut)
> Adding an access modifier to a constructor parameter automatically creates and assigns the property.
```ts
class Product {
  constructor(public name: string, private price: number) {}
}
```
---
### 🔹 readonly
> A readonly property can be set only once (when declared or in the constructor) and cannot be changed later.
```ts
class Order {
  readonly id: number;
  constructor(id: number) { this.id = id; }
}
```
---
### 🔹 Inheritance (extends & super)
> A child class extends a parent class to reuse its properties and methods. super() calls the parent constructor and must be called before using this.
```ts
class Animal {
  constructor(public name: string) {}
  speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal {
  speak() { return this.name + " barks"; } // method overriding
}
```
---
### 🔹 implements (Class + Interface)
> implements forces a class to follow the structure of an interface. If a property or method is missing, TypeScript shows an error.
```ts
interface Shape { area(): number }
class Circle implements Shape {
  constructor(private r: number) {}
  area() { return Math.PI * this.r ** 2; }
}
```
---
### 🔹 Abstract Classes ⭐
> An abstract class is a base class that cannot be created directly with new. It can have abstract methods (no body) that child classes must implement, and normal methods with code.
```ts
abstract class Payment {
  abstract pay(amount: number): void;
  log() { console.log("payment done"); }
}
class UpiPayment extends Payment {
  pay(amount: number) { console.log("Paid " + amount + " via UPI"); }
}
// new Payment(); ❌ cannot create an abstract class
```
---
### ⚖️ Abstract Class vs Interface
| | Abstract class | Interface |
| Has code (implementation) | ✅ Yes | ❌ No |
| Exists at runtime | ✅ Yes | ❌ No |
| Extend / implement many | Only one | Many |
| Constructor | ✅ Yes | ❌ No |
---
### 🔹 Static Members
> static properties and methods belong to the class itself, not to its objects.
```ts
class MathUtil {
  static PI = 3.14;
  static double(n: number) { return n * 2; }
}
MathUtil.double(4); // 8
```
---
### 🔹 Getters & Setters
> get and set let us control how a property is read and updated, for example to add validation.
```ts
class Temp {
  private _c = 0;
  get celsius() { return this._c; }
  set celsius(v: number) {
    if (v < -273) throw new Error("Invalid");
    this._c = v;
  }
}
```
---
### 🔹 Decorators
> A decorator is a function written with @ above a class, method or property that adds behaviour or metadata without changing its code. Angular, NestJS and TypeORM use them heavily. TypeScript 5 supports the standard decorators; older projects use experimentalDecorators.
```ts
function log(original: (...args: any[]) => any, context: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: any[]) {
    console.log(`Calling ${String(context.name)}`);
    return original.apply(this, args);
  };
}

class Cart {
  @log
  checkout() {
    return "paid";
  }
}
new Cart().checkout(); // logs "Calling checkout"
```
---
### 🎯 Interview Questions
- What are public, private and protected? → public: usable anywhere (default); private: only inside the class; protected: inside the class and its subclasses.
- Difference between TypeScript private and JavaScript #private? → TS private is only checked at compile time and disappears in JS; #private is enforced at runtime too.
- What is an abstract class? Difference from an interface? → A base class that can't be instantiated and can mix abstract and real methods; an interface has no implementation and no runtime existence, and a class can implement many interfaces but extend only one class.
- What does implements do? → Forces a class to match an interface's shape, or TypeScript reports an error.
- What are parameter properties? → Constructor parameters with an access modifier (public, private, readonly) that automatically become class properties.
- What is the difference between readonly and const? → const is for variables; readonly is for properties (on classes, interfaces and types).
- What are decorators? → Functions applied with @ to classes, methods or properties to add behaviour or metadata, used in Angular and NestJS.
### ✍️ Practice Task
- Create an abstract class Shape with Circle and Rectangle child classes.
- Build a BankAccount class with a private balance and deposit/withdraw methods.
