## call(), apply(), bind() & Prototype Inheritance
call(), apply(), and bind() are methods used to change the value of this while calling a function. Prototype Inheritance allows one object to access the properties and methods of another object through the prototype chain.
---
### 🔹 call()
> call() invokes a function immediately by passing the this value and arguments individually.
```js
const person1 = { name: "John" };
function greet(city, country) {
  console.log(`Hello, I'm ${this.name} from ${city}, ${country}`);
}
greet.call(person1, "Hyderabad", "India");
// Hello, I'm John from Hyderabad, India
```
---
### 🔹 apply()
> apply() invokes a function immediately by passing the this value and arguments as an array.
```js
const person1 = { name: "John" };
function greet(city, country) {
  console.log(`Hello, I'm ${this.name} from ${city}, ${country}`);
}
greet.apply(person1, ["Hyderabad", "India"]);
// Hello, I'm John from Hyderabad, India
```
---
### 🔹 bind()
> bind() returns a new function with the specified this value without executing it immediately.
```js
const person1 = { name: "John" };
function greet(city) {
  console.log(`Hello, I'm ${this.name} from ${city}`);
}
const newFunction = greet.bind(person1);
newFunction("Hyderabad"); // Hello, I'm John from Hyderabad
```
---
### 🔹 this
> this refers to the object that is executing the current function.
---
### 🔹 Function Borrowing
> Function borrowing allows one object to use the method of another object using call(), apply(), or bind().
```js
const person1 = {
  name: "John",
  greet() {
    console.log(`Hello ${this.name}`);
  },
};
const person2 = { name: "David" };
person1.greet.call(person2); // Hello David
```
---
### 🔹 Partial Application
> Partial application means fixing some arguments of a function in advance using bind().
```js
function multiply(a, b) {
  return a * b;
}
const double = multiply.bind(null, 2);
console.log(double(5)); // 10
```
---
### 🔹 Prototype
> A prototype is an object from which other objects inherit properties and methods.
```js
function Person(name) {
  this.name = name;
}
Person.prototype.sayHello = function () {
  console.log(`Hello ${this.name}`);
};
const user = new Person("John");
user.sayHello(); // Hello John
```
---
### 🔹 Prototype Inheritance
> Prototype inheritance allows an object to access properties and methods from its prototype.
```js
const animal = {
  eats: true,
  walk() {
    console.log("Animal Walking");
  },
};
const dog = Object.create(animal);
dog.name = "Tommy";
console.log(dog.eats); // true
dog.walk(); // Animal Walking
```
---
### 🔹 Prototype Chain
> The prototype chain is the sequence of objects JavaScript searches to find a property or method.
```js
const grandParent = { country: "India" };
const parent = Object.create(grandParent);
parent.state = "Telangana";
const child = Object.create(parent);
child.city = "Hyderabad";

console.log(child.city); // Hyderabad
console.log(child.state); // Telangana
console.log(child.country); // India
```
