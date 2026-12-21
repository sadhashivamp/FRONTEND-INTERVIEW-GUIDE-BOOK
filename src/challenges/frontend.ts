import type { Challenge } from './types'

export const FRONTEND: Challenge[] = [
  {
    id: 'debounce',
    title: 'Debounce',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['closures', 'timers'],
    topic: 'debounce-throttle-memoization-currying',
    description: `Write \`debounce(fn, delay)\`. It returns a new function that waits until \`delay\` ms have passed **without another call**, then calls \`fn\` once with the latest arguments.

Used for search boxes: only search after the user stops typing.

Keep \`this\` and the arguments of the last call.`,
    starter: `function debounce(fn, delay) {
  // your code here
}
`,
    tests: [
      { call: `await (async () => { let n = 0; const d = debounce(() => n++, 50); d(); d(); d(); await sleep(90); return n })()`, expected: 1 },
      { call: `await (async () => { let last; const d = debounce((x) => (last = x), 40); d('a'); d('b'); d('c'); await sleep(80); return last })()`, expected: 'c' },
      { call: `await (async () => { let n = 0; const d = debounce(() => n++, 40); d(); await sleep(70); d(); await sleep(70); return n })()`, expected: 2, hidden: true },
      { call: `await (async () => { let n = 0; const d = debounce(() => n++, 60); d(); await sleep(20); d(); await sleep(20); return n })()`, expected: 0, hidden: true },
      { call: `await (async () => { const obj = { v: 7, get: null, out: 0 }; obj.get = debounce(function () { this.out = this.v }, 30); obj.get(); await sleep(60); return obj.out })()`, expected: 7, hidden: true },
    ],
    hints: [
      'Store a timer id in a variable outside the returned function (a closure).',
      'Every call: clearTimeout(timer), then start a new setTimeout.',
      'Use a normal function (not an arrow) so you can pass `this` with fn.apply(this, args).',
    ],
    solution: `function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
`,
    complexity: 'O(1) per call.',
  },
  {
    id: 'throttle',
    title: 'Throttle',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['closures', 'timers'],
    topic: 'debounce-throttle-memoization-currying',
    description: `Write \`throttle(fn, wait)\`. The returned function calls \`fn\` **immediately** on the first call, then ignores calls until \`wait\` ms have passed.

Used for scroll and resize handlers: run at most once every \`wait\` ms.`,
    starter: `function throttle(fn, wait) {
  // your code here
}
`,
    tests: [
      { call: `(() => { let n = 0; const t = throttle(() => n++, 100); t(); t(); t(); return n })()`, expected: 1 },
      { call: `await (async () => { let n = 0; const t = throttle(() => n++, 40); t(); await sleep(60); t(); return n })()`, expected: 2 },
      { call: `(() => { let got; const t = throttle((x) => (got = x), 100); t(5); t(6); return got })()`, expected: 5, hidden: true },
      { call: `await (async () => { let n = 0; const t = throttle(() => n++, 50); for (let i = 0; i < 5; i++) { t(); await sleep(15) } return n })()`, expected: 2, hidden: true },
    ],
    hints: ['Remember when fn last ran, or keep a "waiting" flag.', 'If waiting, ignore the call; otherwise run fn and start a timer that clears the flag.'],
    solution: `function throttle(fn, wait) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => (waiting = false), wait);
  };
}
`,
    complexity: 'O(1) per call.',
  },
  {
    id: 'memoize',
    title: 'Memoize',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['closures', 'caching'],
    topic: 'debounce-throttle-memoization-currying',
    description: `Write \`memoize(fn)\`. It returns a function that caches results: calling it again with the **same arguments** returns the saved result without calling \`fn\` again.

Treat arguments as the same when \`JSON.stringify(args)\` is the same.`,
    starter: `function memoize(fn) {
  // your code here
}
`,
    tests: [
      { call: `(() => { let calls = 0; const sq = memoize((x) => { calls++; return x * x }); sq(4); sq(4); return [sq(4), calls] })()`, expected: [16, 1] },
      { call: `(() => { let calls = 0; const add = memoize((a, b) => { calls++; return a + b }); add(1, 2); add(2, 1); add(1, 2); return calls })()`, expected: 2 },
      { call: `(() => { let calls = 0; const f = memoize(() => { calls++; return undefined }); f(); f(); return calls })()`, expected: 1, hidden: true },
    ],
    hints: ['Use a Map outside the returned function.', 'Build the key with JSON.stringify(args); check map.has(key), not the value (the result could be undefined).'],
    solution: `function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}
`,
    complexity: 'O(1) lookup after the key is built; memory grows with unique inputs.',
  },
  {
    id: 'curry',
    title: 'Curry',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['closures', 'functions'],
    topic: 'debounce-throttle-memoization-currying',
    description: `Write \`curry(fn)\`. The curried function keeps collecting arguments until it has \`fn.length\` of them, then calls \`fn\`.

\`curry(add3)(1)(2)(3)\`, \`curry(add3)(1, 2)(3)\` and \`curry(add3)(1)(2, 3)\` all return 6.`,
    starter: `function curry(fn) {
  // your code here
}
`,
    tests: [
      { call: `curry((a, b, c) => a + b + c)(1)(2)(3)`, expected: 6 },
      { call: `curry((a, b, c) => a + b + c)(1, 2)(3)`, expected: 6 },
      { call: `curry((a, b, c) => a * b * c)(2)(3, 4)`, expected: 24, hidden: true },
      { call: `curry((a, b) => [a, b])('x', 'y')`, expected: ['x', 'y'], hidden: true },
      { call: `(() => { const add = curry((a, b) => a + b); const plus1 = add(1); return [plus1(1), plus1(10)] })()`, expected: [2, 11], hidden: true },
    ],
    hints: ['fn.length tells you how many arguments fn expects.', 'Return a function that, if it has enough arguments, calls fn; otherwise returns another function that adds more.'],
    solution: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}
`,
    complexity: 'O(n) for n arguments.',
  },
  {
    id: 'promise-all',
    title: 'Promise.all polyfill',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['promises', 'async'],
    topic: 'promises',
    description: `Write \`promiseAll(items)\` that works like \`Promise.all\`:

- Resolves with an array of results **in the same order** as the input, even if they finish in a different order.
- Rejects as soon as any promise rejects.
- Plain values (not promises) count as already resolved.
- An empty array resolves to \`[]\`.`,
    starter: `function promiseAll(items) {
  // your code here
}
`,
    tests: [
      { call: `await promiseAll([1, Promise.resolve(2), new Promise((r) => setTimeout(() => r(3), 20))])`, expected: [1, 2, 3] },
      { call: `await promiseAll([new Promise((r) => setTimeout(() => r('slow'), 40)), Promise.resolve('fast')])`, expected: ['slow', 'fast'] },
      { call: `await promiseAll([])`, expected: [] },
      { call: `await promiseAll([Promise.resolve(1), Promise.reject(new Error('boom'))]).catch((e) => 'rejected: ' + e.message)`, expected: 'rejected: boom', hidden: true },
      { call: `promiseAll([1]) instanceof Promise`, expected: true, hidden: true },
    ],
    hints: [
      'Return new Promise((resolve, reject) => ...).',
      'Use Promise.resolve(item).then(...) for each item, store results by index, and count how many finished.',
      'Resolve when the count equals items.length. Handle the empty array first.',
    ],
    solution: `function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const results = [];
    let done = 0;
    if (items.length === 0) return resolve(results);
    items.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value;
        done++;
        if (done === items.length) resolve(results);
      }, reject);
    });
  });
}
`,
    complexity: 'O(n) for n promises.',
  },
  {
    id: 'promise-all-settled',
    title: 'Promise.allSettled polyfill',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['promises', 'async'],
    topic: 'promises',
    description: `Write \`allSettled(items)\` that works like \`Promise.allSettled\`. It never rejects. It resolves with one object per item, in order:

- \`{ status: 'fulfilled', value }\` or
- \`{ status: 'rejected', reason }\``,
    starter: `function allSettled(items) {
  // your code here
}
`,
    tests: [
      { call: `await allSettled([Promise.resolve(1), Promise.reject('no')])`, expected: [{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'no' }] },
      { call: `await allSettled([])`, expected: [] },
      { call: `await allSettled([new Promise((r) => setTimeout(() => r('a'), 30)), 'b'])`, expected: [{ status: 'fulfilled', value: 'a' }, { status: 'fulfilled', value: 'b' }], hidden: true },
    ],
    hints: ['Map each item to a promise that always fulfills, then use Promise.all on those.'],
    solution: `function allSettled(items) {
  return Promise.all(
    items.map((item) =>
      Promise.resolve(item).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  );
}
`,
    complexity: 'O(n).',
  },
  {
    id: 'with-timeout',
    title: 'Promise with timeout',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['promises', 'timers'],
    topic: 'promises',
    description: `Write \`withTimeout(promise, ms)\`. It resolves or rejects like \`promise\`, but if \`promise\` hasn't settled after \`ms\` milliseconds it rejects with \`new Error('Timeout')\`.

Real use: give up on a slow fetch.`,
    starter: `function withTimeout(promise, ms) {
  // your code here
}
`,
    tests: [
      { call: `await withTimeout(new Promise((r) => setTimeout(() => r('ok'), 10)), 100)`, expected: 'ok' },
      { call: `await withTimeout(new Promise((r) => setTimeout(() => r('late'), 200)), 30).catch((e) => e.message)`, expected: 'Timeout' },
      { call: `await withTimeout(Promise.reject(new Error('fail')), 50).catch((e) => e.message)`, expected: 'fail', hidden: true },
    ],
    hints: ['Promise.race takes the first promise to settle.', 'Race the original promise against one that rejects after ms.'],
    solution: `function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Timeout')), ms)
  );
  return Promise.race([promise, timeout]);
}
`,
    complexity: 'O(1).',
  },
  {
    id: 'retry',
    title: 'Retry an async function',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['async', 'error handling'],
    topic: 'async-await-fetch-api',
    description: `Write \`retry(fn, times)\`. Call the async function \`fn\`. If it throws, try again, up to \`times\` **extra** attempts. Return the first successful result. If every attempt fails, throw the last error.`,
    starter: `async function retry(fn, times) {
  // your code here
}
`,
    tests: [
      { call: `await (async () => { let n = 0; return await retry(async () => { n++; if (n < 3) throw new Error('fail ' + n); return 'ok after ' + n }, 5) })()`, expected: 'ok after 3' },
      { call: `await (async () => { let n = 0; try { await retry(async () => { n++; throw new Error('always ' + n) }, 2) } catch (e) { return [e.message, n] } })()`, expected: ['always 3', 3] },
      { call: `await (async () => { let n = 0; await retry(async () => { n++; return 1 }, 3); return n })()`, expected: 1, hidden: true },
    ],
    hints: ['A for loop from 0 to times (inclusive) with try/catch inside.', 'Save the error in a variable; throw it after the loop.'],
    solution: `async function retry(fn, times) {
  let lastError;
  for (let attempt = 0; attempt <= times; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}
`,
    complexity: 'At most times + 1 calls.',
  },
  {
    id: 'async-pool',
    title: 'Limit concurrent requests',
    group: 'frontend',
    difficulty: 'Hard',
    tags: ['promises', 'concurrency'],
    topic: 'promises',
    description: `Write \`runWithLimit(tasks, limit)\`. \`tasks\` is an array of functions that each return a promise. Run them so that **no more than \`limit\` run at the same time**, start the next one as soon as one finishes, and resolve with all results in the original order.

Asked in senior interviews: "upload 100 files, but only 3 at a time".`,
    starter: `async function runWithLimit(tasks, limit) {
  // your code here
}
`,
    tests: [
      { call: `await runWithLimit([() => Promise.resolve(1), () => Promise.resolve(2), () => Promise.resolve(3)], 2)`, expected: [1, 2, 3] },
      { call: `await (async () => { let running = 0, max = 0; const task = (v) => async () => { running++; max = Math.max(max, running); await sleep(20); running--; return v }; const out = await runWithLimit([1, 2, 3, 4, 5].map(task), 2); return [out, max] })()`, expected: [[1, 2, 3, 4, 5], 2] },
      { call: `await runWithLimit([], 3)`, expected: [], hidden: true },
      { call: `await (async () => { const order = []; const t = (v, ms) => async () => { await sleep(ms); order.push(v); return v }; const out = await runWithLimit([t('a', 60), t('b', 10), t('c', 10)], 2); return [out, order] })()`, expected: [['a', 'b', 'c'], ['b', 'c', 'a']], hidden: true },
    ],
    hints: [
      'Keep an index of the next task to start.',
      'Start `limit` "workers". Each worker loops: take the next index, await that task, store the result by index.',
      'await Promise.all(workers) and return the results.',
    ],
    solution: `async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  }
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}
`,
    complexity: 'O(n) tasks, at most limit running at once.',
  },
  {
    id: 'deep-clone',
    title: 'Deep clone',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['objects', 'recursion'],
    topic: 'deep-copy-shallow-copy-object-cloning',
    description: `Write \`deepClone(value)\` that copies objects and arrays at every level, so changing the copy never changes the original.

Support plain objects, arrays, \`Date\`, and primitives. Bonus: handle circular references.`,
    starter: `function deepClone(value) {
  // your code here
}
`,
    tests: [
      { call: `(() => { const a = { x: 1, y: { z: [1, 2] } }; const b = deepClone(a); b.y.z.push(3); return [a.y.z.length, b.y.z.length] })()`, expected: [2, 3] },
      { call: `deepClone([1, [2, [3]]])`, expected: [1, [2, [3]]] },
      { call: `deepClone(5)`, expected: 5 },
      { call: `(() => { const d = new Date(0); const c = deepClone({ d }); return [c.d instanceof Date, c.d !== d, c.d.getTime()] })()`, expected: [true, true, 0], hidden: true },
      { call: `(() => { const a = { n: 1 }; a.self = a; const b = deepClone(a); return [b.self === b, b !== a] })()`, expected: [true, true], hidden: true },
      { call: `deepClone(null)`, expected: null, hidden: true },
    ],
    hints: [
      'If value is not an object (or is null), return it as is.',
      'For arrays and objects, create a new empty one and copy each key with a recursive call.',
      'For circular references, keep a WeakMap from original → copy and reuse the copy if you see the same object again.',
    ],
    solution: `function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (value instanceof Date) return new Date(value.getTime());
  if (seen.has(value)) return seen.get(value);
  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key], seen);
  }
  return copy;
}
`,
    complexity: 'O(n) for n values in the structure.',
  },
  {
    id: 'deep-equal',
    title: 'Deep equal',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['objects', 'recursion'],
    topic: 'objects',
    description: `Write \`deepEqual(a, b)\` that returns \`true\` when two values have the same structure and values. \`===\` only compares references for objects, so \`{ x: 1 } === { x: 1 }\` is false, but \`deepEqual\` should say true.

Handle primitives, arrays and plain objects (order of keys doesn't matter).`,
    starter: `function deepEqual(a, b) {
  // your code here
}
`,
    tests: [
      { call: `deepEqual({ x: 1, y: [1, 2] }, { y: [1, 2], x: 1 })`, expected: true },
      { call: `deepEqual({ x: 1 }, { x: 2 })`, expected: false },
      { call: `deepEqual([1, 2], [1, 2, 3])`, expected: false },
      { call: `deepEqual({ a: undefined }, { b: undefined })`, expected: false, hidden: true },
      { call: `deepEqual(null, {})`, expected: false, hidden: true },
      { call: `deepEqual([1, { a: [2] }], [1, { a: [2] }])`, expected: true, hidden: true },
      { call: `deepEqual([], {})`, expected: false, hidden: true },
    ],
    hints: ['If a === b return true. If either is not an object (or is null), return false.', 'Compare array-ness, key counts, then every key recursively.'],
    solution: `function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
}
`,
    complexity: 'O(n) for n values.',
  },
  {
    id: 'flatten',
    title: 'Flatten an array',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['arrays', 'recursion'],
    topic: 'common-coding-questions',
    description: `Write \`flatten(arr, depth = Infinity)\` that flattens nested arrays up to \`depth\` levels, like \`arr.flat(depth)\`. Don't use \`.flat()\`.`,
    starter: `function flatten(arr, depth = Infinity) {
  // your code here
}
`,
    tests: [
      { call: `flatten([1, [2, [3, [4]]]])`, expected: [1, 2, 3, 4] },
      { call: `flatten([1, [2, [3, [4]]]], 1)`, expected: [1, 2, [3, [4]]] },
      { call: `flatten([])`, expected: [], hidden: true },
      { call: `flatten([[1, 2], [3], 4], 0)`, expected: [[1, 2], [3], 4], hidden: true },
      { call: `flatten([['a'], [['b']]], 2)`, expected: ['a', 'b'], hidden: true },
    ],
    hints: ['Loop over items. If an item is an array and depth > 0, push the items of flatten(item, depth - 1).'],
    solution: `function flatten(arr, depth = Infinity) {
  const out = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) out.push(...flatten(item, depth - 1));
    else out.push(item);
  }
  return out;
}
`,
    complexity: 'O(n) for n total items.',
  },
  {
    id: 'event-emitter',
    title: 'Event emitter',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['classes', 'design'],
    topic: 'oops-concepts',
    description: `Build an \`EventEmitter\` class with:

- \`on(event, listener)\`: add a listener.
- \`off(event, listener)\`: remove that listener.
- \`emit(event, ...args)\`: call every listener for the event with the args, in the order they were added. Return \`true\` if there were listeners, else \`false\`.
- \`once(event, listener)\`: listener runs only the first time.`,
    starter: `class EventEmitter {
  // your code here
}
`,
    tests: [
      { call: `(() => { const e = new EventEmitter(); const got = []; e.on('hi', (n) => got.push('a' + n)); e.on('hi', (n) => got.push('b' + n)); e.emit('hi', 1); return got })()`, expected: ['a1', 'b1'] },
      { call: `(() => { const e = new EventEmitter(); let n = 0; const f = () => n++; e.on('x', f); e.emit('x'); e.off('x', f); e.emit('x'); return n })()`, expected: 1 },
      { call: `(() => { const e = new EventEmitter(); let n = 0; e.once('x', () => n++); e.emit('x'); e.emit('x'); return n })()`, expected: 1 },
      { call: `new EventEmitter().emit('nothing')`, expected: false, hidden: true },
      { call: `(() => { const e = new EventEmitter(); e.on('s', (a, b) => (e.sum = a + b)); return [e.emit('s', 2, 3), e.sum] })()`, expected: [true, 5], hidden: true },
    ],
    hints: ['Store listeners in an object or Map: event name → array of functions.', 'For once, wrap the listener in a function that calls off() and then the listener.'],
    solution: `class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  on(event, listener) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(listener);
    return this;
  }
  off(event, listener) {
    const list = this.events.get(event) || [];
    this.events.set(event, list.filter((l) => l !== listener && l.original !== listener));
    return this;
  }
  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    wrapper.original = listener;
    return this.on(event, wrapper);
  }
  emit(event, ...args) {
    const list = this.events.get(event);
    if (!list || list.length === 0) return false;
    [...list].forEach((l) => l(...args));
    return true;
  }
}
`,
    complexity: 'emit is O(k) for k listeners.',
  },
  {
    id: 'array-map',
    title: 'Array.prototype.map polyfill',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['polyfills', 'arrays'],
    topic: 'polyfills',
    description: `Add \`Array.prototype.myMap(callback)\` that works like \`map\`: returns a new array with \`callback(item, index, array)\` for each item.`,
    starter: `Array.prototype.myMap = function (callback) {
  // your code here
};
`,
    tests: [
      { call: `[1, 2, 3].myMap((x) => x * 2)`, expected: [2, 4, 6] },
      { call: `['a', 'b'].myMap((x, i) => x + i)`, expected: ['a0', 'b1'] },
      { call: `(() => { const a = [1, 2]; const b = a.myMap((x) => x); return b !== a })()`, expected: true, hidden: true },
      { call: `[5].myMap((x, i, arr) => arr.length)`, expected: [1], hidden: true },
    ],
    hints: ['Inside the function, `this` is the array.', 'Create a new array and push callback(this[i], i, this).'],
    solution: `Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};
`,
    complexity: 'O(n).',
  },
  {
    id: 'array-filter',
    title: 'Array.prototype.filter polyfill',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['polyfills', 'arrays'],
    topic: 'polyfills',
    description: `Add \`Array.prototype.myFilter(callback)\` that works like \`filter\`: returns a new array with the items where \`callback(item, index, array)\` is truthy.`,
    starter: `Array.prototype.myFilter = function (callback) {
  // your code here
};
`,
    tests: [
      { call: `[1, 2, 3, 4].myFilter((x) => x % 2 === 0)`, expected: [2, 4] },
      { call: `['a', 'b', 'c'].myFilter((x, i) => i > 0)`, expected: ['b', 'c'] },
      { call: `[0, 1, '', 'x', null].myFilter(Boolean)`, expected: [1, 'x'], hidden: true },
    ],
    hints: ['Same as map, but push this[i] only when the callback returns something truthy.'],
    solution: `Array.prototype.myFilter = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) result.push(this[i]);
  }
  return result;
};
`,
    complexity: 'O(n).',
  },
  {
    id: 'array-reduce',
    title: 'Array.prototype.reduce polyfill',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['polyfills', 'arrays'],
    topic: 'polyfills',
    description: `Add \`Array.prototype.myReduce(callback, initialValue)\` that works like \`reduce\`.

- With an initial value, start from it and index 0.
- **Without** one, use the first item as the start and begin at index 1.
- On an empty array with no initial value, throw a \`TypeError\`.`,
    starter: `Array.prototype.myReduce = function (callback, initialValue) {
  // your code here
};
`,
    tests: [
      { call: `[1, 2, 3].myReduce((sum, x) => sum + x, 0)`, expected: 6 },
      { call: `[1, 2, 3].myReduce((sum, x) => sum + x)`, expected: 6 },
      { call: `[].myReduce((a, b) => a + b)`, throws: 'TypeError' },
      { call: `[].myReduce((a, b) => a + b, 10)`, expected: 10, hidden: true },
      { call: `['a', 'b'].myReduce((acc, x, i) => acc + x + i, '')`, expected: 'a0b1', hidden: true },
      { call: `[[1], [2]].myReduce((acc, x) => acc.concat(x), [])`, expected: [1, 2], hidden: true },
    ],
    hints: ['Use arguments.length to know whether an initial value was passed. Checking initialValue === undefined is not enough, because someone can pass undefined on purpose.', 'Pick the starting accumulator and start index, then loop.'],
    solution: `Array.prototype.myReduce = function (callback, initialValue) {
  let i = 0;
  let acc;
  if (arguments.length >= 2) {
    acc = initialValue;
  } else {
    if (this.length === 0) throw new TypeError('Reduce of empty array with no initial value');
    acc = this[0];
    i = 1;
  }
  for (; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);
  }
  return acc;
};
`,
    complexity: 'O(n).',
  },
  {
    id: 'function-bind',
    title: 'Function.prototype.bind polyfill',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['polyfills', 'this'],
    topic: 'call-apply-bind-prototype-inheritance',
    description: `Add \`Function.prototype.myBind(thisArg, ...args)\` that works like \`bind\`: it returns a new function that calls the original with \`this\` set to \`thisArg\`, the bound \`args\` first, then any new arguments.`,
    starter: `Function.prototype.myBind = function (thisArg, ...args) {
  // your code here
};
`,
    tests: [
      { call: `(function () { return this.name }).myBind({ name: 'Chinna' })()`, expected: 'Chinna' },
      { call: `(function (a, b) { return this.x + a + b }).myBind({ x: 1 }, 2)(3)`, expected: 6 },
      { call: `(() => { function greet(g, p) { return g + ', ' + this.n + p } const hi = greet.myBind({ n: 'Ravi' }, 'Hi'); return [hi('!'), hi('?')] })()`, expected: ['Hi, Ravi!', 'Hi, Ravi?'], hidden: true },
    ],
    hints: ['`this` inside myBind is the original function.', 'Return a function that uses fn.apply(thisArg, [...args, ...newArgs]).'],
    solution: `Function.prototype.myBind = function (thisArg, ...args) {
  const fn = this;
  return function (...more) {
    return fn.apply(thisArg, [...args, ...more]);
  };
};
`,
    complexity: 'O(1).',
  },
  {
    id: 'once',
    title: 'Once',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['closures'],
    topic: 'closures',
    description: `Write \`once(fn)\`. The returned function calls \`fn\` only the **first** time and remembers the result. Every later call returns that same first result without calling \`fn\`.

Real use: initialise something only once (e.g. an analytics SDK).`,
    starter: `function once(fn) {
  // your code here
}
`,
    tests: [
      { call: `(() => { let n = 0; const init = once(() => ++n); init(); init(); return n })()`, expected: 1 },
      { call: `(() => { const f = once((a, b) => a + b); return [f(1, 2), f(10, 20)] })()`, expected: [3, 3] },
      { call: `(() => { let n = 0; const f = once(() => { n++; return undefined }); f(); f(); return n })()`, expected: 1, hidden: true },
    ],
    hints: ['Keep a `called` flag and a `result` in the closure.'],
    solution: `function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
`,
    complexity: 'O(1).',
  },
  {
    id: 'pipe',
    title: 'Compose and pipe',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['functions'],
    topic: 'functions',
    description: `Write \`pipe(...fns)\` that returns a function running the functions **left to right**: \`pipe(f, g)(x)\` is \`g(f(x))\`.

Then write \`compose(...fns)\` that runs them **right to left**: \`compose(f, g)(x)\` is \`f(g(x))\`.`,
    starter: `function pipe(...fns) {
  // your code here
}

function compose(...fns) {
  // your code here
}
`,
    tests: [
      { call: `pipe((x) => x + 1, (x) => x * 2)(3)`, expected: 8 },
      { call: `compose((x) => x + 1, (x) => x * 2)(3)`, expected: 7 },
      { call: `pipe()(5)`, expected: 5, hidden: true },
      { call: `pipe((s) => s.trim(), (s) => s.toUpperCase(), (s) => s + '!')('  hi ')`, expected: 'HI!', hidden: true },
    ],
    hints: ['reduce over the functions, starting from the input value.', 'compose is pipe with the functions reversed (reduceRight).'],
    solution: `function pipe(...fns) {
  return (input) => fns.reduce((value, fn) => fn(value), input);
}

function compose(...fns) {
  return (input) => fns.reduceRight((value, fn) => fn(value), input);
}
`,
    complexity: 'O(k) for k functions.',
  },
  {
    id: 'group-by',
    title: 'Group by',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['arrays', 'objects'],
    topic: 'array-methods',
    description: `Write \`groupBy(items, keyFn)\` that returns an object where each key is \`keyFn(item)\` and each value is the array of items with that key, in their original order.`,
    starter: `function groupBy(items, keyFn) {
  // your code here
}
`,
    tests: [
      { call: `groupBy([1, 2, 3, 4, 5], (n) => (n % 2 ? 'odd' : 'even'))`, expected: { odd: [1, 3, 5], even: [2, 4] } },
      { call: `groupBy(['apple', 'avocado', 'banana'], (s) => s[0])`, expected: { a: ['apple', 'avocado'], b: ['banana'] } },
      { call: `groupBy([], (x) => x)`, expected: {}, hidden: true },
      { call: `groupBy([{ d: 'IT', n: 'A' }, { d: 'HR', n: 'B' }, { d: 'IT', n: 'C' }], (e) => e.d)`, expected: { IT: [{ d: 'IT', n: 'A' }, { d: 'IT', n: 'C' }], HR: [{ d: 'HR', n: 'B' }] }, hidden: true },
    ],
    hints: ['Use reduce with {} as the start. Create the array for a key the first time you see it.'],
    solution: `function groupBy(items, keyFn) {
  return items.reduce((groups, item) => {
    const key = keyFn(item);
    (groups[key] ||= []).push(item);
    return groups;
  }, {});
}
`,
    complexity: 'O(n).',
  },
  {
    id: 'chunk',
    title: 'Chunk an array',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['arrays'],
    topic: 'array-methods',
    description: `Write \`chunk(arr, size)\` that splits the array into groups of \`size\`. The last group can be smaller. Used for pagination and grid rows.`,
    starter: `function chunk(arr, size) {
  // your code here
}
`,
    tests: [
      { call: `chunk([1, 2, 3, 4, 5], 2)`, expected: [[1, 2], [3, 4], [5]] },
      { call: `chunk(['a', 'b', 'c'], 3)`, expected: [['a', 'b', 'c']] },
      { call: `chunk([], 2)`, expected: [], hidden: true },
      { call: `chunk([1, 2], 5)`, expected: [[1, 2]], hidden: true },
    ],
    hints: ['Loop i from 0 in steps of size and push arr.slice(i, i + size).'],
    solution: `function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}
`,
    complexity: 'O(n).',
  },
  {
    id: 'get-path',
    title: 'Safe get by path',
    group: 'frontend',
    difficulty: 'Medium',
    tags: ['objects', 'strings'],
    topic: 'objects',
    description: `Write \`get(obj, path, defaultValue)\` like lodash's \`_.get\`. \`path\` is a string like \`'user.address.city'\` or \`'items[0].name'\`. Return the value at that path, or \`defaultValue\` if any part is missing.`,
    starter: `function get(obj, path, defaultValue) {
  // your code here
}
`,
    tests: [
      { call: `get({ user: { address: { city: 'Hyderabad' } } }, 'user.address.city')`, expected: 'Hyderabad' },
      { call: `get({ user: {} }, 'user.address.city', 'N/A')`, expected: 'N/A' },
      { call: `get({ items: [{ name: 'Pen' }, { name: 'Book' }] }, 'items[1].name')`, expected: 'Book' },
      { call: `get({ a: { b: 0 } }, 'a.b', 5)`, expected: 0, hidden: true },
      { call: `get(null, 'a', 'x')`, expected: 'x', hidden: true },
      { call: `get({ a: { b: null } }, 'a.b.c', 'd')`, expected: 'd', hidden: true },
    ],
    hints: ["Turn '[0]' into '.0' with replace, then split on '.'.", 'Walk the keys; if the current value is null or undefined, return the default.', 'Only use the default when the final value is undefined (0 and null are real values).'],
    solution: `function get(obj, path, defaultValue) {
  const keys = path.replace(/\\[(\\w+)\\]/g, '.$1').split('.').filter(Boolean);
  let current = obj;
  for (const key of keys) {
    if (current === null || current === undefined) return defaultValue;
    current = current[key];
  }
  return current === undefined ? defaultValue : current;
}
`,
    complexity: 'O(k) for k path parts.',
  },
  {
    id: 'class-names',
    title: 'classNames helper',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['react', 'strings'],
    description: `Write \`classNames(...args)\` (like the popular npm package used with React). It joins CSS class names with spaces:

- strings and numbers are added,
- in objects, keys with truthy values are added,
- arrays are handled recursively,
- falsy values are skipped.`,
    starter: `function classNames(...args) {
  // your code here
}
`,
    tests: [
      { call: `classNames('btn', 'btn--primary')`, expected: 'btn btn--primary' },
      { call: `classNames('btn', { active: true, disabled: false })`, expected: 'btn active' },
      { call: `classNames('a', null, undefined, false, '', 0, 'b')`, expected: 'a b', hidden: true },
      { call: `classNames(['a', ['b', { c: true }]], { d: 1 })`, expected: 'a b c d', hidden: true },
    ],
    hints: ['Collect names into an array, then join(" ").', 'Check the type of each arg: string/number, array (recurse), object (loop keys).'],
    solution: `function classNames(...args) {
  const out = [];
  for (const arg of args) {
    if (!arg) continue;
    if (typeof arg === 'string' || typeof arg === 'number') out.push(arg);
    else if (Array.isArray(arg)) {
      const inner = classNames(...arg);
      if (inner) out.push(inner);
    } else if (typeof arg === 'object') {
      for (const key in arg) if (arg[key]) out.push(key);
    }
  }
  return out.join(' ');
}
`,
    complexity: 'O(n) for n names.',
  },
  {
    id: 'parse-query',
    title: 'Parse a query string',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['strings', 'browser'],
    topic: 'browser-apis',
    description: `Write \`parseQuery(url)\` that returns an object of the query parameters. Decode values (\`%20\` → space). A key that appears more than once becomes an array. Without using \`URLSearchParams\` is the interview version, but any way that passes is fine.`,
    starter: `function parseQuery(url) {
  // your code here
}
`,
    tests: [
      { call: `parseQuery('https://shop.com/search?q=shoes&page=2')`, expected: { q: 'shoes', page: '2' } },
      { call: `parseQuery('/p?name=Sadha%20Shivam')`, expected: { name: 'Sadha Shivam' } },
      { call: `parseQuery('/p?tag=js&tag=react')`, expected: { tag: ['js', 'react'] } },
      { call: `parseQuery('/no-query')`, expected: {}, hidden: true },
      { call: `parseQuery('/p?flag&x=1')`, expected: { flag: '', x: '1' }, hidden: true },
    ],
    hints: ["Take the part after '?', split on '&', then split each on the first '='.", 'Use decodeURIComponent on keys and values.'],
    solution: `function parseQuery(url) {
  const query = url.includes('?') ? url.slice(url.indexOf('?') + 1).split('#')[0] : '';
  const result = {};
  for (const pair of query.split('&')) {
    if (!pair) continue;
    const [rawKey, ...rest] = pair.split('=');
    const key = decodeURIComponent(rawKey);
    const value = decodeURIComponent(rest.join('=').replace(/\\+/g, ' '));
    if (key in result) result[key] = [].concat(result[key], value);
    else result[key] = value;
  }
  return result;
}
`,
    complexity: 'O(n) for the length of the URL.',
  },
  {
    id: 'camel-case',
    title: 'Convert to camelCase',
    group: 'frontend',
    difficulty: 'Easy',
    tags: ['strings'],
    topic: 'string-methods',
    description: `Write \`toCamelCase(str)\` that turns \`'background-color'\`, \`'user_first_name'\` or \`'Hello world'\` into camelCase: \`'backgroundColor'\`, \`'userFirstName'\`, \`'helloWorld'\`.`,
    starter: `function toCamelCase(str) {
  // your code here
}
`,
    tests: [
      { call: `toCamelCase('background-color')`, expected: 'backgroundColor' },
      { call: `toCamelCase('user_first_name')`, expected: 'userFirstName' },
      { call: `toCamelCase('Hello world')`, expected: 'helloWorld' },
      { call: `toCamelCase('already')`, expected: 'already', hidden: true },
      { call: `toCamelCase('  many   spaces here ')`, expected: 'manySpacesHere', hidden: true },
    ],
    hints: ['Split on anything that is not a letter or digit, drop empty parts.', 'Lowercase the first word; capitalise the first letter of the others.'],
    solution: `function toCamelCase(str) {
  const words = str.split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return words
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('');
}
`,
    complexity: 'O(n).',
  },
]
