## Trees & Binary Search Tree (BST)
A tree is a hierarchy of nodes. Most tree problems are solved with recursion (DFS) or a queue (BFS). Think: "what do I need from the left and right child?"
---
### 🔹 Binary Tree
> A binary tree is a tree where each node has at most two children: left and right. The top node is the root; nodes with no children are leaves.
```js
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Helper used in the examples: build a tree from level order, null = missing node
// buildTree([3, 9, 20, null, null, 15, 7])
//        3
//       / \
//      9   20
//         /  \
//        15   7
```
---
### 🔹 Binary Search Tree (BST) ⭐
> A BST is a binary tree where every node's left subtree has smaller values and right subtree has larger values. Inorder traversal of a BST gives sorted order. Search/insert are O(log n) when balanced, O(n) in the worst case.
---
### 🔹 Traversals ⭐
| Type | Order | Use |
| Preorder | Root → Left → Right | Copy / serialize tree |
| Inorder | Left → Root → Right | Sorted output of BST |
| Postorder | Left → Right → Root | Delete tree, compute heights |
| Level order (BFS) | Level by level | Shortest depth, level views |
```js
function inorder(root, result = []) {
  if (!root) return result;
  inorder(root.left, result);
  result.push(root.val);
  inorder(root.right, result);
  return result;
}
```
---
### ❓ 1. Maximum Depth of Binary Tree ⭐
```js
// Number of nodes on the longest path from root to a leaf.
maxDepth(buildTree([3, 9, 20, null, null, 15, 7])); // → 3
```
```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```
> Depth = 1 + the deeper child's depth; an empty tree has depth 0. Time O(n), Space O(h) for the recursion stack.
---
### ❓ 2. Invert Binary Tree ⭐
```js
// Mirror the tree: swap the left and right children of every node.
inorder(invertTree(buildTree([4, 2, 7, 1, 3, 6, 9]))); // → [9, 7, 6, 4, 3, 2, 1]
```
```js
function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}

function inorder(root, result = []) {
  if (!root) return result;
  inorder(root.left, result); result.push(root.val); inorder(root.right, result);
  return result;
}
```
> Swap the children at every node (any traversal order works). Inorder of the mirrored BST comes out in descending order. Time O(n), Space O(h).
---
### ❓ 3. Same Tree
```js
isSameTree(buildTree([1, 2, 3]), buildTree([1, 2, 3])); // → true
isSameTree(buildTree([1, 2]), buildTree([1, null, 2])); // → false
```
```js
function isSameTree(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```
> Both empty → same; one empty or different values → not same; otherwise compare both subtrees. Time O(n).
---
### ❓ 4. Level Order Traversal (BFS) ⭐
```js
levelOrder(buildTree([3, 9, 20, null, null, 15, 7])); // → [[3], [9, 20], [15, 7]]
```
```js
function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  while (queue.length) {
    const size = queue.length;
    const level = [];
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}
```
> Use a queue. For each level, process exactly the nodes currently in it (size), adding their children for the next level. Time O(n), Space O(n).
---
### ❓ 5. Validate Binary Search Tree ⭐
```js
isValidBST(buildTree([2, 1, 3])); // → true
isValidBST(buildTree([5, 1, 4, null, null, 3, 6])); // → false
```
```js
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) &&
         isValidBST(root.right, root.val, max);
}
```
> Checking only parent vs child is wrong (a deep node can break the rule with an ancestor). Pass down a valid (min, max) range. In the second tree, 4 is in the right subtree of 5 but smaller. Time O(n).
---
### ❓ 6. Lowest Common Ancestor of a BST
```js
const bst = buildTree([6, 2, 8, 0, 4, 7, 9]);
lowestCommonAncestor(bst, { val: 2 }, { val: 8 }).val; // → 6
lowestCommonAncestor(bst, { val: 2 }, { val: 4 }).val; // → 2
```
```js
function lowestCommonAncestor(root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;
  }
  return null;
}
```
> If both values are smaller go left, if both bigger go right; otherwise the current node is where they split, which is the LCA. Time O(h), Space O(1).
---
### ❓ 7. Path Sum
```js
// Is there a root-to-leaf path whose values add up to targetSum?
hasPathSum(buildTree([5, 4, 8, 11, null, 13, 4, 7, 2]), 22); // → true
```
```js
function hasPathSum(root, targetSum) {
  if (!root) return false;
  if (!root.left && !root.right) return root.val === targetSum;
  const rest = targetSum - root.val;
  return hasPathSum(root.left, rest) || hasPathSum(root.right, rest);
}
```
> Subtract the node value as you go down and check at the leaves. The path is 5 → 4 → 11 → 2. Time O(n).
---
### 🎯 Interview Questions
- Difference between binary tree and BST? → A binary tree just has up to two children per node; a BST also keeps left < node < right everywhere, which enables O(log n) search when balanced.
- Explain DFS vs BFS. When to use each? → DFS goes deep first (recursion/stack), good for paths, depth and tree sums; BFS goes level by level (queue), good for shortest paths and level views.
- What does inorder traversal of a BST give? → The values in sorted ascending order.
- Why can a BST become O(n)? → If values are inserted in sorted order the tree becomes a skewed chain, like a linked list. Self-balancing trees (AVL, red-black) prevent this.
- The DOM is a tree: how would you find all elements with a class? → DFS (or BFS) over element.children, collecting nodes whose classList contains the class, which is what getElementsByClassName does.
### ✍️ Practice Task
- Solve: Symmetric Tree, Diameter of Binary Tree, Kth Smallest in BST, Right Side View.
