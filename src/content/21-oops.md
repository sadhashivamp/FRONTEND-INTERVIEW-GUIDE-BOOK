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
