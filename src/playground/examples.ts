export const STARTER = `// JavaScript editor: write code and press Run (Ctrl/Cmd + Enter).
// console.log output shows on the right (below on phones).

const skills = ["React", "TypeScript", "Python", "SQL"];

skills.forEach((skill, i) => {
  console.log(\`\${i + 1}. \${skill}\`);
});

const user = { name: "Chinna", role: "Frontend Engineer", skills };
console.log(user);
`

export const EXAMPLES: { name: string; code: string }[] = [
  { name: 'Starter', code: STARTER },
  {
    name: 'Event loop order',
    code: `console.log("1: sync");

setTimeout(() => console.log("4: macrotask (setTimeout)"), 0);

Promise.resolve().then(() => console.log("3: microtask (promise)"));

queueMicrotask(() => console.log("3b: microtask (queueMicrotask)"));

console.log("2: sync");
`,
  },
  {
    name: 'Closures',
    code: `function makeCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    get: () => count,
  };
}

const counter = makeCounter();
counter.increment();
counter.increment();
console.log("count:", counter.get());

// var vs let in loops
for (var i = 0; i < 3; i++) setTimeout(() => console.log("var i:", i));
for (let j = 0; j < 3; j++) setTimeout(() => console.log("let j:", j));
`,
  },
  {
    name: 'Promises & async/await',
    code: `const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function main() {
  console.time("parallel");
  const results = await Promise.all([wait(300, "A"), wait(200, "B"), wait(100, "C")]);
  console.timeEnd("parallel");
  console.log(results);

  const first = await Promise.race([wait(300, "slow"), wait(50, "fast")]);
  console.log("race winner:", first);

  const settled = await Promise.allSettled([wait(10, "ok"), Promise.reject(new Error("failed"))]);
  console.log(settled.map((r) => r.status));
}

await main();
`,
  },
  {
    name: 'Array methods',
    code: `const orders = [
  { id: 1, customer: "Chinna", amount: 2500, status: "delivered" },
  { id: 2, customer: "Priya", amount: 4000, status: "cancelled" },
  { id: 3, customer: "Chinna", amount: 1200, status: "delivered" },
  { id: 4, customer: "Rahul", amount: 800, status: "pending" },
];

const delivered = orders.filter((o) => o.status === "delivered");
const total = delivered.reduce((sum, o) => sum + o.amount, 0);
const names = [...new Set(orders.map((o) => o.customer))];
const byCustomer = orders.reduce((groups, o) => {
  (groups[o.customer] ??= []).push(o.id);
  return groups;
}, {});

console.log("delivered total:", total);
console.log("customers:", names);
console.log(byCustomer);
console.table(orders);
`,
  },
  {
    name: 'this & call/apply/bind',
    code: `const person = {
  name: "Chinna",
  greet() {
    return "Hi, I'm " + this.name;
  },
};

console.log(person.greet());

const greet = person.greet;
try {
  console.log(greet()); // this is undefined in strict mode
} catch (e) {
  console.error(e.message);
}

console.log(greet.call({ name: "Ravi" }));
const bound = greet.bind({ name: "Anita" });
console.log(bound());
`,
  },
  {
    name: 'Debounce',
    code: `function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const search = debounce((q) => console.log("searching for:", q), 200);

search("r");
search("re");
search("rea");
search("react"); // only this one runs
`,
  },
]
