## Graphs, BFS & DFS
Graphs model connections: friends, routes, dependencies, and grids. Number of Islands is in almost every top-25 list, so learn the two traversals, BFS and DFS, and how to avoid visiting a node twice.
---
### 🔹 Graph ⭐
> A graph is a set of nodes (vertices) connected by edges. Edges can be directed (one-way, like following someone) or undirected (two-way, like friendship), and weighted or unweighted. A tree is a connected graph with no cycles.
---
### 🔹 Adjacency List
> The usual way to store a graph in interviews: a Map (or object) from each node to the list of its neighbours. A 2D grid is also a graph, where each cell's neighbours are up, down, left and right.
```js
const edges = [[0, 1], [0, 2], [1, 3]];
const graph = new Map();
for (const [a, b] of edges) {
  if (!graph.has(a)) graph.set(a, []);
  if (!graph.has(b)) graph.set(b, []);
  graph.get(a).push(b);
  graph.get(b).push(a); // undirected: add both ways
}
// 0 → [1, 2], 1 → [0, 3], 2 → [0], 3 → [1]
```
---
### ⚖️ BFS vs DFS ⭐
| | BFS | DFS |
| Uses | Queue | Recursion / stack |
| Order | Level by level | As deep as possible first |
| Best for | Shortest path in unweighted graphs | Connectivity, cycles, paths, islands |
| Visited set | ✅ Needed | ✅ Needed |
- Always keep a visited set (or mark grid cells) so cycles don't cause infinite loops.
---
### ❓ 1. BFS Traversal Order
```js
// Return nodes in BFS order starting from start.
bfs({ A: ["B", "C"], B: ["D"], C: ["D", "E"], D: [], E: [] }, "A"); // → ["A", "B", "C", "D", "E"]
```
```js
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const next of graph[node]) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
  return order;
}
```
> Mark nodes as visited when you enqueue them, not when you dequeue, so a node is never added twice. Time O(V + E).
---
### ❓ 2. Number of Islands ⭐
```js
// "1" is land, "0" is water. Count groups of land connected up/down/left/right.
numIslands([["1", "1", "0", "0"], ["1", "0", "0", "1"], ["0", "0", "1", "1"]]); // → 2
```
```js
function numIslands(grid) {
  let count = 0;
  function sink(r, c) {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] !== "1") return;
    grid[r][c] = "0"; // mark visited
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  }
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === "1") { count++; sink(r, c); }
    }
  }
  return count;
}
```
> Each time you find unvisited land, that's a new island: count it and flood-fill (DFS) the whole island so it isn't counted again. Time O(rows × cols).
---
### ❓ 3. Shortest Path in an Unweighted Graph
```js
// Fewest edges from start to end, or -1 if unreachable.
shortestPath({ A: ["B", "C"], B: ["D"], C: ["E"], D: ["E"], E: [] }, "A", "E"); // → 2
```
```js
function shortestPath(graph, start, end) {
  const visited = new Set([start]);
  const queue = [[start, 0]];
  while (queue.length) {
    const [node, dist] = queue.shift();
    if (node === end) return dist;
    for (const next of graph[node]) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([next, dist + 1]);
      }
    }
  }
  return -1;
}
```
> BFS reaches nodes in order of distance, so the first time you reach end is the shortest path (A → C → E). For weighted graphs use Dijkstra.
---
### ❓ 4. Course Schedule (Cycle Detection) ⭐
```js
// numCourses courses; [a, b] means "take b before a". Can you finish them all?
canFinish(2, [[1, 0]]); // → true
canFinish(2, [[1, 0], [0, 1]]); // → false
```
```js
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
  let taken = 0;
  while (queue.length) {
    const c = queue.shift();
    taken++;
    for (const next of graph[c]) {
      if (--indegree[next] === 0) queue.push(next);
    }
  }
  return taken === numCourses;
}
```
> Topological sort (Kahn's algorithm): repeatedly take courses with no remaining prerequisites. If some are never freed, there's a cycle. The same idea orders build steps and module imports. Time O(V + E).
---
### ❓ 5. Find All Text in a Nested Tree (Frontend)
```js
// Collect every "text" value from a nested component tree, depth first.
collectText({ text: "App", children: [{ text: "Header", children: [] }, { text: "Main", children: [{ text: "Card", children: [] }] }] }); // → ["App", "Header", "Main", "Card"]
```
```js
function collectText(node) {
  const result = [];
  const stack = [node];
  while (stack.length) {
    const current = stack.pop();
    result.push(current.text);
    // push children in reverse so the first child is processed first
    for (let i = current.children.length - 1; i >= 0; i--) stack.push(current.children[i]);
  }
  return result;
}
```
> Iterative DFS with an explicit stack avoids recursion limits on very deep trees, like walking the DOM or a JSON menu.
---
### 🎯 Interview Questions
- What is the difference between a tree and a graph? → A tree is a connected graph with no cycles and exactly one path between any two nodes; graphs can have cycles, many paths and disconnected parts.
- When do you use BFS vs DFS? → BFS for shortest paths in unweighted graphs and level-by-level work; DFS for exploring everything, connected components, cycle detection and paths.
- Why do we need a visited set? → Graphs can have cycles; without tracking visited nodes the traversal can loop forever or repeat work.
- Adjacency list vs adjacency matrix? → A list stores only existing edges (O(V + E) space, best for sparse graphs); a matrix is V × V (O(V²) space) but checks an edge in O(1).
- What is topological sort? → An order of nodes in a directed acyclic graph where every edge goes from earlier to later, e.g. task or build dependencies.
### ✍️ Practice Task
- Solve: Flood Fill, Max Area of Island, Rotting Oranges, Clone Graph, Course Schedule II.
