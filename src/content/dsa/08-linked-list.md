## Linked List
A linked list is a chain of nodes where each node points to the next. Most problems use pointer tricks: dummy node, two pointers, or fast and slow pointers.
---
### 🔹 Linked List ⭐
> A linked list is a linear data structure where each node holds a value and a reference to the next node. Unlike arrays, nodes are not stored contiguously, so insert/delete at a known position is O(1) but access by index is O(n).
```js
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}
// 1 -> 2 -> 3 -> null
const head = new ListNode(1, new ListNode(2, new ListNode(3)));

// Helpers used in the examples below
const fromArray = (arr) => arr.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (node) => { const out = []; while (node) { out.push(node.val); node = node.next; } return out; };
```
| Operation | Array | Linked List |
| Access by index | O(1) | O(n) |
| Insert/delete at start | O(n) | O(1) |
| Search | O(n) | O(n) |
---
### 🔹 Dummy Node Trick
> A dummy (sentinel) node placed before head removes special cases when the head itself may change. Return dummy.next at the end.
---
### ❓ 1. Reverse a Linked List ⭐
```js
// Reverse a singly linked list.
toArray(reverseList(fromArray([1, 2, 3]))); // → [3, 2, 1]
```
```js
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next; // save
    curr.next = prev;       // flip
    prev = curr;            // move prev
    curr = next;            // move curr
  }
  return prev;
}
```
> Walk the list and flip each node's next pointer to the previous node, keeping prev, curr and next. Time O(n), Space O(1).
---
### ❓ 2. Merge Two Sorted Lists ⭐
```js
toArray(mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]))); // → [1, 1, 2, 3, 4, 4]
```
```js
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}
```
> A dummy head avoids special-casing the first node; attach whichever list has the smaller value, then the leftovers. Time O(n + m), Space O(1).
---
### ❓ 3. Middle of the Linked List
```js
// Return the middle node (the second middle if the length is even).
middleNode(fromArray([1, 2, 3, 4, 5])).val; // → 3
middleNode(fromArray([1, 2, 3, 4])).val; // → 3
```
```js
function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}
```
> Fast moves 2 steps, slow moves 1. When fast reaches the end, slow is in the middle. Time O(n), Space O(1).
---
### ❓ 4. Linked List Cycle ⭐
```js
// Detect whether the list has a cycle.
hasCycle(fromArray([1, 2, 3])); // → false
```
```js
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```
> Floyd's algorithm: in a loop the fast pointer eventually laps the slow one and they meet. Time O(n), Space O(1) (a Set-based solution needs O(n) space).
---
### ❓ 5. Remove Nth Node From End
```js
toArray(removeNthFromEnd(fromArray([1, 2, 3, 4, 5]), 2)); // → [1, 2, 3, 5]
```
```js
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy, slow = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next;
  while (fast) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}
```
> Move fast n + 1 steps ahead, then move both until fast falls off the end; slow is just before the node to delete. The dummy handles removing the head. Time O(n).
---
### ❓ 6. Palindrome Linked List
```js
isPalindromeList(fromArray([1, 2, 2, 1])); // → true
```
```js
function isPalindromeList(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  let second = reverseList(slow); // reverseList from problem 1
  let first = head;
  while (second) {
    if (first.val !== second.val) return false;
    first = first.next;
    second = second.next;
  }
  return true;
}

function reverseList(head) {
  let prev = null, curr = head;
  while (curr) { const next = curr.next; curr.next = prev; prev = curr; curr = next; }
  return prev;
}
```
> Find the middle, reverse the second half, then compare both halves. Time O(n), Space O(1).
---
### ❓ 7. Add Two Numbers
```js
// Digits are stored in reverse order: 2→4→3 is 342. 342 + 465 = 807.
toArray(addTwoNumbers(fromArray([2, 4, 3]), fromArray([5, 6, 4]))); // → [7, 0, 8]
```
```js
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;
    l1 = l1 && l1.next;
    l2 = l2 && l2.next;
  }
  return dummy.next;
}
```
> Add digit by digit like on paper, carrying over 10s; keep looping while there's a carry. Time O(max(n, m)).
---
### 🎯 Interview Questions
- Array vs linked list: when to use which? → Arrays for fast index access and cache-friendly loops; linked lists when you insert/delete often at known nodes (e.g. LRU cache with a doubly linked list).
- What is a dummy node and why use it? → A fake node before the head so operations that change the head don't need special cases.
- How do you detect a cycle without extra memory? → Floyd's fast and slow pointers: if they ever meet, there's a cycle.
- Singly vs doubly linked list? → Singly nodes have next only; doubly nodes have next and prev, allowing O(1) removal of a given node and backward traversal, at the cost of more memory.
### ✍️ Practice Task
- Solve: Remove Duplicates from Sorted List, Intersection of Two Lists, Reorder List, LRU Cache (Map + doubly linked list).
