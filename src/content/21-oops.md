## OOPS Concepts
Object-Oriented Programming organizes code around classes and objects. Its four pillars are Encapsulation, Inheritance, Polymorphism and Abstraction.
---
### 🔹 Class
> A class is a blueprint for creating objects that share properties and methods.
What does the new keyword do internally?
- Creates an empty object
- Binds this
- Links the prototype
- Returns the object
```js
class Student {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    console.log(`My name is ${this.name}`);
  }
}

const student = new Student("Sadha Shivam");
student.introduce(); // My name is Sadha Shivam
```
---
### 🔹 Object
> An object is an instance created from a class that represents a real entity.
---
### 🔹 Encapsulation
> Encapsulation is the process of hiding internal data and exposing only required methods, allowing access only through public methods.
- #balance is private
- Cannot be accessed outside the class
- This is data hiding
```js
class BankAccount {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
  }
  getBalance() {
    console.log(this.#balance);
  }
}

const acc = new BankAccount();
acc.deposit(100);
acc.getBalance(); // 100
```
---
### 🔹 Inheritance
> Inheritance allows a child class to reuse properties and methods of a parent class.
```js
class Dad {
  property() {
    console.log("10rs");
  }
}

class Kid extends Dad {
  playing() {
    console.log("Playing....");
  }
}

const kid = new Kid();
kid.playing(); // Playing....
kid.property(); // 10rs
```
---
### 🔹 Polymorphism
> Polymorphism allows the same method name to behave differently depending on the object that calls it.
```js
class Vehicle {
  move() {
    return "Vehicle Moving....";
  }
}

class Car extends Vehicle {
  move() {
    return "Car moving....";
  }
}

const c = new Car();
const v = new Vehicle();
console.log(c.move()); // Car moving....
console.log(v.move()); // Vehicle Moving....
```
We can still call the parent method from the child using super:
```js
class Car extends Vehicle {
  move() {
    return super.move();
  }
}

console.log(new Car().move()); // Vehicle Moving....
```
---
### 🔹 Abstraction
> Abstraction is the concept of exposing only essential functionalities and hiding the implementation details. It shows what an object can do and hides how it does it.
```js
class Payment {
  pay(amount) {
    // abstract idea: payment can be done
    // no implementation here
  }
}

class UpiPayment extends Payment {
  pay(amount) {
    return `Paid ₹${amount} using UPI`;
  }
}

class CardPayment extends Payment {
  pay(amount) {
    return `Paid ₹${amount} using Card`;
  }
}

function makePayment(paymentMethod, amount) {
  console.log(paymentMethod.pay(amount));
}

makePayment(new UpiPayment(), 500); // Paid ₹500 using UPI
makePayment(new CardPayment(), 1000); // Paid ₹1000 using Card
```
---
### 🔹 Constructor Function vs Class
> Before ES6, objects were created with constructor functions and methods were added to the prototype. A class is cleaner syntax over the same prototype system ("syntactic sugar"), but classes must be called with new and run in strict mode.
```js
// Constructor function (old way)
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi ${this.name}`;
};

// Class (ES6) — same thing underneath
class PersonClass {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hi ${this.name}`;
  }
}
typeof PersonClass; // "function"
```
---
### 🔹 super in the Constructor ⭐
> A child class constructor must call super() before using this. super() runs the parent constructor so the parent's properties are set up.
```js
class Animal {
  constructor(name) {
    this.name = name;
  }
}
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // must come before this
    this.breed = breed;
  }
}
new Dog("Tommy", "Lab"); // { name: "Tommy", breed: "Lab" }
```
---
### 🔹 Getters & Setters 🆕
> get and set define properties that run a function when read or assigned. Setters are useful for validation; getters for computed values.
```js
class User {
  constructor(first, last) {
    this.first = first;
    this.last = last;
  }
  get fullName() {
    return `${this.first} ${this.last}`;
  }
  set fullName(value) {
    [this.first, this.last] = value.split(" ");
  }
}
const u = new User("Sadha", "Shivam");
u.fullName; // "Sadha Shivam" (no brackets)
u.fullName = "Chinna P";
u.first; // "Chinna"
```
---
### 🔹 Static Methods & Properties 🆕
> static members belong to the class itself, not to instances. They are used for helpers and factory methods.
```js
class MathUtil {
  static PI = 3.14;
  static square(n) {
    return n * n;
  }
}
MathUtil.square(4); // 16
new MathUtil().square; // undefined → not on instances
```
---
### 🔹 Private Fields & Methods (#) 🆕
> Names starting with # are truly private: they can only be used inside the class body. Accessing them outside is a SyntaxError.
```js
class Counter {
  #count = 0;
  #log() {
    console.log(this.#count);
  }
  increment() {
    this.#count++;
    this.#log();
  }
}
const c = new Counter();
c.increment(); // 1
// c.#count; ❌ SyntaxError
```
---
### 🔹 prototype vs __proto__ ⭐
> prototype is a property of constructor functions and classes: the object that new instances will inherit from. __proto__ (or Object.getPrototypeOf) is the link on every object pointing to the object it inherits from.
```js
class Car {}
const myCar = new Car();

Car.prototype; // object shared by all cars
Object.getPrototypeOf(myCar) === Car.prototype; // true
myCar.__proto__ === Car.prototype; // true (older way)
Car.prototype.__proto__ === Object.prototype; // true
Object.prototype.__proto__; // null → end of the chain
```
---
### 🔹 instanceof
> instanceof checks whether a constructor's prototype appears anywhere in an object's prototype chain.
```js
class Animal {}
class Dog extends Animal {}
const d = new Dog();
d instanceof Dog; // true
d instanceof Animal; // true
d instanceof Object; // true
```
---
### ⚖️ Four Pillars of OOP
| Pillar | Meaning | JavaScript tool |
| Encapsulation | Hide data, expose methods | #private fields, closures |
| Inheritance | Reuse parent code | extends, super |
| Polymorphism | Same method, different behaviour | Method overriding |
| Abstraction | Show what, hide how | Base classes, simple public methods |
---
### 🎯 Interview Questions
- What are the four pillars of OOP? → Encapsulation, Inheritance, Polymorphism, Abstraction.
- Is a JavaScript class a new object model? → No, it is syntactic sugar over prototypes; typeof a class is "function".
- What does the new keyword do? → Creates an empty object, links its prototype, binds this to it, runs the constructor and returns the object.
- Why must we call super() before this in a child constructor? → The parent constructor must create and initialise this first.
- Difference between prototype and __proto__? → prototype is on constructors (the blueprint); __proto__ is on objects (the link to what they inherit from).
- What are static methods? → Methods on the class itself, not on instances.
- How do you make a property private? → Use #fieldName (or a closure).
### ✍️ Practice Task
- Create a Shape class with an area() method and override it in Circle and Rectangle.
- Add a getter area and a setter that rejects negative radius values.
- Rewrite a class as a constructor function with prototype methods.
