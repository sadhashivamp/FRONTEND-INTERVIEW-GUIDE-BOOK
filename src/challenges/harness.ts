import type { Test } from './types'

// Helpers available to tests (and to the user's code).
// Helpers available to tests (and to the user's code). They are put on the global object,
// so the user's code can still declare its own ListNode or sleep without an error.
export const HELPERS = String.raw`
globalThis.sleep = (ms) => new Promise((r) => setTimeout(r, ms));
globalThis.ListNode = class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } };
globalThis.TreeNode = class TreeNode { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } };
globalThis.fromArray = (arr) => { let head = null; for (let i = arr.length - 1; i >= 0; i--) head = new ListNode(arr[i], head); return head; };
globalThis.toArray = (head) => { const out = []; let n = head, guard = 0; while (n && guard++ < 10000) { out.push(n.val); n = n.next; } return out; };
globalThis.buildTree = (values) => {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0]); const queue = [root]; let i = 1;
  while (queue.length && i < values.length) {
    const node = queue.shift();
    if (i < values.length && values[i] !== null) { node.left = new TreeNode(values[i]); queue.push(node.left); } i++;
    if (i < values.length && values[i] !== null) { node.right = new TreeNode(values[i]); queue.push(node.right); } i++;
  }
  return root;
};
`

export const COMPARE = String.raw`
function __sortDeep(v) {
  if (Array.isArray(v)) return v.map(__sortDeep).sort((a, b) => { const x = JSON.stringify(a), y = JSON.stringify(b); return x < y ? -1 : x > y ? 1 : 0; });
  return v;
}
function __equal(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return Number.isNaN(a) && Number.isNaN(b);
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && __equal(a[k], b[k]));
}
`

// Body of an async function: the user's code, then the tests.
// It returns [{ pass, got, error, ms }] in the same order as the tests.
export function buildProgram(userCode: string, tests: Test[]): string {
  const cases = tests
    .map(
      (t, i) => `  async () => {
    const t0 = performance.now();
    const spec = __specs[${i}];
    try {
      const got = await (async () => (${t.call}))();
      const ms = performance.now() - t0;
      if (spec.throws) return { pass: false, got, threw: null, ms };
      const pass = spec.compare === 'sorted' ? __equal(__sortDeep(got), __sortDeep(spec.expected)) : __equal(got, spec.expected);
      return { pass, got, ms };
    } catch (e) {
      const ms = performance.now() - t0;
      const name = e && e.name ? e.name : 'Error';
      if (spec.throws) return { pass: name === spec.throws, threw: name + ': ' + (e && e.message), ms };
      return { pass: false, error: name + ': ' + (e && e.message !== undefined ? e.message : String(e)), ms };
    }
  }`,
    )
    .join(',\n')
  const specs = JSON.stringify(tests.map((t) => ({ expected: t.expected, throws: t.throws, compare: t.compare })))
  return `${COMPARE}
const __specs = ${specs};
// ---- your code ----
${userCode}
// ---- tests ----
;const __cases = [
${cases}
];
const __results = [];
for (let i = 0; i < __cases.length; i++) {
  const r = await __cases[i]();
  __results.push(r);
  if (typeof globalThis.__report === 'function') globalThis.__report(i, r);
}
return __results;
`
}
