import type { Challenge } from './types'

export const DSA: Challenge[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['hashing', 'arrays'],
    topic: 'hashing-map-set',
    description: `Given an array \`nums\` and a number \`target\`, return the **indexes** of the two numbers that add up to \`target\`, as \`[i, j]\` with \`i < j\`. There is exactly one answer.

Try to do it in one pass, O(n).`,
    starter: `function twoSum(nums, target) {
  // your code here
}
`,
    tests: [
      { call: `twoSum([2, 7, 11, 15], 9)`, expected: [0, 1] },
      { call: `twoSum([3, 2, 4], 6)`, expected: [1, 2] },
      { call: `twoSum([3, 3], 6)`, expected: [0, 1], hidden: true },
      { call: `twoSum([-1, -2, -3, -4, -5], -8)`, expected: [2, 4], hidden: true },
      { call: `twoSum([0, 4, 3, 0], 0)`, expected: [0, 3], hidden: true },
    ],
    hints: ['For each number, the partner you need is target - num.', 'Keep a Map of number → index for the numbers you have already seen.'],
    solution: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
`,
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['stack', 'strings'],
    topic: 'stack-queue',
    description: `Given a string of \`()[]{}\`, return \`true\` if every bracket is closed by the same type, in the right order.`,
    starter: `function isValid(s) {
  // your code here
}
`,
    tests: [
      { call: `isValid('()[]{}')`, expected: true },
      { call: `isValid('([)]')`, expected: false },
      { call: `isValid('{[]}')`, expected: true },
      { call: `isValid('(')`, expected: false, hidden: true },
      { call: `isValid(')(')`, expected: false, hidden: true },
      { call: `isValid('')`, expected: true, hidden: true },
    ],
    hints: ['Push opening brackets on a stack.', 'On a closing bracket, the top of the stack must be its matching opener.', 'At the end the stack must be empty.'],
    solution: `function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
`,
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'valid-palindrome',
    title: 'Valid Palindrome',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['two pointers', 'strings'],
    topic: 'two-pointers',
    description: `Return \`true\` if the string reads the same forwards and backwards, **ignoring case and anything that isn't a letter or digit**.`,
    starter: `function isPalindrome(s) {
  // your code here
}
`,
    tests: [
      { call: `isPalindrome('A man, a plan, a canal: Panama')`, expected: true },
      { call: `isPalindrome('race a car')`, expected: false },
      { call: `isPalindrome(' ')`, expected: true, hidden: true },
      { call: `isPalindrome('0P')`, expected: false, hidden: true },
      { call: `isPalindrome('Madam')`, expected: true, hidden: true },
    ],
    hints: ['Clean the string with a regex, or skip non-alphanumeric characters with two pointers.', 'Compare from both ends moving inward.'],
    solution: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}
`,
    complexity: 'O(n) time.',
  },
  {
    id: 'contains-duplicate',
    title: 'Contains Duplicate',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['hashing'],
    topic: 'hashing-map-set',
    description: `Return \`true\` if any value appears at least twice in the array.`,
    starter: `function containsDuplicate(nums) {
  // your code here
}
`,
    tests: [
      { call: `containsDuplicate([1, 2, 3, 1])`, expected: true },
      { call: `containsDuplicate([1, 2, 3, 4])`, expected: false },
      { call: `containsDuplicate([])`, expected: false, hidden: true },
    ],
    hints: ['A Set only keeps unique values.'],
    solution: `function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}
`,
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'max-profit',
    title: 'Best Time to Buy and Sell Stock',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['arrays', 'greedy'],
    topic: 'arrays',
    description: `\`prices[i]\` is the price on day \`i\`. Buy on one day and sell on a **later** day. Return the biggest profit, or 0 if you can't make any.`,
    starter: `function maxProfit(prices) {
  // your code here
}
`,
    tests: [
      { call: `maxProfit([7, 1, 5, 3, 6, 4])`, expected: 5 },
      { call: `maxProfit([7, 6, 4, 3, 1])`, expected: 0 },
      { call: `maxProfit([2, 4, 1])`, expected: 2, hidden: true },
      { call: `maxProfit([1])`, expected: 0, hidden: true },
    ],
    hints: ['Track the lowest price seen so far.', 'At each day, profit = price - lowest; keep the best.'],
    solution: `function maxProfit(prices) {
  let lowest = Infinity;
  let best = 0;
  for (const price of prices) {
    lowest = Math.min(lowest, price);
    best = Math.max(best, price - lowest);
  }
  return best;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'move-zeroes',
    title: 'Move Zeroes',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['two pointers', 'arrays'],
    topic: 'two-pointers',
    description: `Move all \`0\`s to the end of the array **in place**, keeping the order of the other numbers. Don't return anything; change \`nums\` itself.`,
    starter: `function moveZeroes(nums) {
  // your code here
}
`,
    tests: [
      { call: `(() => { const a = [0, 1, 0, 3, 12]; moveZeroes(a); return a })()`, expected: [1, 3, 12, 0, 0] },
      { call: `(() => { const a = [0]; moveZeroes(a); return a })()`, expected: [0] },
      { call: `(() => { const a = [1, 2, 0, 0, 3]; moveZeroes(a); return a })()`, expected: [1, 2, 3, 0, 0], hidden: true },
    ],
    hints: ['Keep a "write" index. Copy every non-zero to nums[write++].', 'Fill the rest with zeroes.'],
    solution: `function moveZeroes(nums) {
  let write = 0;
  for (const n of nums) {
    if (n !== 0) nums[write++] = n;
  }
  while (write < nums.length) nums[write++] = 0;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'longest-common-prefix',
    title: 'Longest Common Prefix',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['strings'],
    topic: 'strings',
    description: `Return the longest starting text that all the strings share. Return \`''\` if there is none.`,
    starter: `function longestCommonPrefix(strs) {
  // your code here
}
`,
    tests: [
      { call: `longestCommonPrefix(['flower', 'flow', 'flight'])`, expected: 'fl' },
      { call: `longestCommonPrefix(['dog', 'racecar', 'car'])`, expected: '' },
      { call: `longestCommonPrefix(['alone'])`, expected: 'alone', hidden: true },
      { call: `longestCommonPrefix([])`, expected: '', hidden: true },
    ],
    hints: ['Start with the first string as the prefix.', 'While a string does not start with the prefix, cut the last character off the prefix.'],
    solution: `function longestCommonPrefix(strs) {
  if (strs.length === 0) return '';
  let prefix = strs[0];
  for (const s of strs) {
    while (!s.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}
`,
    complexity: 'O(total characters).',
  },
  {
    id: 'first-unique-char',
    title: 'First Unique Character',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['hashing', 'strings'],
    topic: 'hashing-map-set',
    description: `Return the **index** of the first character that appears only once in the string, or \`-1\`.`,
    starter: `function firstUniqChar(s) {
  // your code here
}
`,
    tests: [
      { call: `firstUniqChar('leetcode')`, expected: 0 },
      { call: `firstUniqChar('loveleetcode')`, expected: 2 },
      { call: `firstUniqChar('aabb')`, expected: -1, hidden: true },
    ],
    hints: ['First pass: count each character in a Map.', 'Second pass: return the first index whose count is 1.'],
    solution: `function firstUniqChar(s) {
  const count = new Map();
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1);
  for (let i = 0; i < s.length; i++) {
    if (count.get(s[i]) === 1) return i;
  }
  return -1;
}
`,
    complexity: 'O(n) time.',
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['binary search'],
    topic: 'sorting-binary-search',
    description: `\`nums\` is sorted in increasing order. Return the index of \`target\`, or \`-1\` if it isn't there. Must be O(log n).`,
    starter: `function search(nums, target) {
  // your code here
}
`,
    tests: [
      { call: `search([-1, 0, 3, 5, 9, 12], 9)`, expected: 4 },
      { call: `search([-1, 0, 3, 5, 9, 12], 2)`, expected: -1 },
      { call: `search([5], 5)`, expected: 0, hidden: true },
      { call: `search([], 1)`, expected: -1, hidden: true },
      { call: `search([1, 3, 5, 7, 9, 11, 13], 1)`, expected: 0, hidden: true },
    ],
    hints: ['Keep low and high. Look at mid = Math.floor((low + high) / 2).', 'If nums[mid] < target, search the right half; otherwise the left half.'],
    solution: `function search(nums, target) {
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
`,
    complexity: 'O(log n) time, O(1) space.',
  },
  {
    id: 'climb-stairs',
    title: 'Climbing Stairs',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['dynamic programming'],
    topic: 'dynamic-programming-basics',
    description: `You can climb 1 or 2 steps at a time. In how many different ways can you reach the top of \`n\` steps?`,
    starter: `function climbStairs(n) {
  // your code here
}
`,
    tests: [
      { call: `climbStairs(2)`, expected: 2 },
      { call: `climbStairs(3)`, expected: 3 },
      { call: `climbStairs(1)`, expected: 1, hidden: true },
      { call: `climbStairs(45)`, expected: 1836311903, hidden: true },
    ],
    hints: ['ways(n) = ways(n - 1) + ways(n - 2), like Fibonacci.', 'Plain recursion is too slow for n = 45. Keep only the last two values.'],
    solution: `function climbStairs(n) {
  let a = 1; // ways to reach step 0
  let b = 1; // ways to reach step 1
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'fizz-buzz',
    title: 'FizzBuzz',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['basics'],
    description: `Return an array of strings for 1 to \`n\`: \`'Fizz'\` for multiples of 3, \`'Buzz'\` for multiples of 5, \`'FizzBuzz'\` for multiples of both, otherwise the number as a string.`,
    starter: `function fizzBuzz(n) {
  // your code here
}
`,
    tests: [
      { call: `fizzBuzz(5)`, expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
      { call: `fizzBuzz(15)[14]`, expected: 'FizzBuzz' },
      { call: `fizzBuzz(0)`, expected: [], hidden: true },
    ],
    hints: ['Check divisible by 15 first.'],
    solution: `function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push('FizzBuzz');
    else if (i % 3 === 0) out.push('Fizz');
    else if (i % 5 === 0) out.push('Buzz');
    else out.push(String(i));
  }
  return out;
}
`,
    complexity: 'O(n).',
  },
  {
    id: 'reverse-linked-list',
    title: 'Reverse Linked List',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['linked list'],
    topic: 'linked-list',
    description: `Reverse a singly linked list and return the new head. Each node is \`{ val, next }\` (a \`ListNode\`).

The tests build lists with \`fromArray([1, 2, 3])\` and read them back with \`toArray(head)\`. You can use these helpers too.`,
    starter: `// class ListNode { constructor(val, next = null) { this.val = val; this.next = next } }

function reverseList(head) {
  // your code here
}
`,
    tests: [
      { call: `toArray(reverseList(fromArray([1, 2, 3, 4, 5])))`, expected: [5, 4, 3, 2, 1] },
      { call: `toArray(reverseList(fromArray([1, 2])))`, expected: [2, 1] },
      { call: `toArray(reverseList(fromArray([])))`, expected: [], hidden: true },
    ],
    hints: ['Keep prev = null and walk with current.', 'At each node: save next, point current.next to prev, move prev and current forward.'],
    solution: `function reverseList(head) {
  let prev = null;
  let current = head;
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'max-depth',
    title: 'Maximum Depth of Binary Tree',
    group: 'dsa',
    difficulty: 'Easy',
    tags: ['trees', 'recursion'],
    topic: 'trees-binary-search-tree-bst',
    description: `Return the number of nodes on the longest path from the root down to a leaf. Each node is \`{ val, left, right }\` (a \`TreeNode\`).

The tests build trees from level-order arrays with \`buildTree([3, 9, 20, null, null, 15, 7])\`.`,
    starter: `function maxDepth(root) {
  // your code here
}
`,
    tests: [
      { call: `maxDepth(buildTree([3, 9, 20, null, null, 15, 7]))`, expected: 3 },
      { call: `maxDepth(buildTree([1, null, 2]))`, expected: 2 },
      { call: `maxDepth(buildTree([]))`, expected: 0, hidden: true },
      { call: `maxDepth(buildTree([1, 2, null, 3, null, 4]))`, expected: 4, hidden: true },
    ],
    hints: ['An empty tree has depth 0.', 'Depth = 1 + the bigger depth of the left and right subtrees.'],
    solution: `function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
`,
    complexity: 'O(n) time, O(h) space for the recursion.',
  },
  {
    id: 'max-subarray',
    title: 'Maximum Subarray',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['dynamic programming', 'arrays'],
    topic: 'dynamic-programming-basics',
    description: `Find the contiguous part of the array (at least one number) with the largest sum, and return that sum. (Kadane's algorithm.)`,
    starter: `function maxSubArray(nums) {
  // your code here
}
`,
    tests: [
      { call: `maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])`, expected: 6 },
      { call: `maxSubArray([1])`, expected: 1 },
      { call: `maxSubArray([-3, -1, -2])`, expected: -1, hidden: true },
      { call: `maxSubArray([5, 4, -1, 7, 8])`, expected: 23, hidden: true },
    ],
    hints: ['At each number, either extend the current sum or start fresh from this number.', 'current = max(num, current + num); best = max(best, current).'],
    solution: `function maxSubArray(nums) {
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'longest-substring',
    title: 'Longest Substring Without Repeating Characters',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['sliding window', 'strings'],
    topic: 'sliding-window',
    description: `Return the length of the longest substring with no repeated characters.`,
    starter: `function lengthOfLongestSubstring(s) {
  // your code here
}
`,
    tests: [
      { call: `lengthOfLongestSubstring('abcabcbb')`, expected: 3 },
      { call: `lengthOfLongestSubstring('bbbbb')`, expected: 1 },
      { call: `lengthOfLongestSubstring('pwwkew')`, expected: 3 },
      { call: `lengthOfLongestSubstring('')`, expected: 0, hidden: true },
      { call: `lengthOfLongestSubstring('abba')`, expected: 2, hidden: true },
      { call: `lengthOfLongestSubstring('dvdf')`, expected: 3, hidden: true },
    ],
    hints: ['Use a sliding window with a left pointer.', 'Remember the last index of each character; when you see a repeat inside the window, move left past it.'],
    solution: `function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) left = lastSeen.get(ch) + 1;
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
`,
    complexity: 'O(n) time, O(k) space for k different characters.',
  },
  {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['hashing', 'strings'],
    topic: 'hashing-map-set',
    description: `Group words that are anagrams of each other (same letters, different order). The order of the groups and of the words inside them doesn't matter.`,
    starter: `function groupAnagrams(words) {
  // your code here
}
`,
    tests: [
      { call: `groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])`, expected: [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']], compare: 'sorted' },
      { call: `groupAnagrams([''])`, expected: [['']], compare: 'sorted' },
      { call: `groupAnagrams(['a'])`, expected: [['a']], compare: 'sorted', hidden: true },
      { call: `groupAnagrams(['ab', 'ba', 'abc'])`, expected: [['ab', 'ba'], ['abc']], compare: 'sorted', hidden: true },
    ],
    hints: ['Anagrams have the same letters when sorted: "eat" and "tea" both become "aet".', 'Use that sorted string as a Map key.'],
    solution: `function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}
`,
    complexity: 'O(n · k log k) for n words of length k.',
  },
  {
    id: 'top-k-frequent',
    title: 'Top K Frequent Elements',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['hashing', 'sorting'],
    topic: 'hashing-map-set',
    description: `Return the \`k\` most frequent numbers. The answer is unique; order doesn't matter.`,
    starter: `function topKFrequent(nums, k) {
  // your code here
}
`,
    tests: [
      { call: `topKFrequent([1, 1, 1, 2, 2, 3], 2)`, expected: [1, 2], compare: 'sorted' },
      { call: `topKFrequent([1], 1)`, expected: [1], compare: 'sorted' },
      { call: `topKFrequent([4, 4, 5, 5, 5, 6, 7, 7, 7, 7], 2)`, expected: [5, 7], compare: 'sorted', hidden: true },
    ],
    hints: ['Count with a Map.', 'Sort the entries by count (or use bucket sort for O(n)) and take the first k.'],
    solution: `function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  return [...count.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}
`,
    complexity: 'O(n log n) with sorting; O(n) with bucket sort.',
  },
  {
    id: 'product-except-self',
    title: 'Product of Array Except Self',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['arrays', 'prefix sums'],
    topic: 'arrays',
    description: `Return an array where each position holds the product of all the **other** numbers. Don't use division, and do it in O(n).`,
    starter: `function productExceptSelf(nums) {
  // your code here
}
`,
    tests: [
      { call: `productExceptSelf([1, 2, 3, 4])`, expected: [24, 12, 8, 6] },
      { call: `productExceptSelf([-1, 1, 0, -3, 3])`, expected: [0, 0, 9, 0, 0] },
      { call: `productExceptSelf([2, 3])`, expected: [3, 2], hidden: true },
    ],
    hints: ['Product except self = (product of everything to the left) × (product of everything to the right).', 'Fill left products in one pass, then multiply by right products in a second pass from the end.'],
    solution: `function productExceptSelf(nums) {
  const out = new Array(nums.length).fill(1);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    out[i] = left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    out[i] *= right;
    right *= nums[i];
  }
  return out.map((x) => (x === 0 ? 0 : x)); // turn -0 into 0
}
`,
    complexity: 'O(n) time, O(1) extra space.',
  },
  {
    id: 'merge-intervals',
    title: 'Merge Intervals',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['sorting', 'arrays'],
    topic: 'sorting-binary-search',
    description: `Merge all overlapping intervals \`[start, end]\` and return them sorted by start. Touching intervals like \`[1, 4]\` and \`[4, 5]\` also merge.`,
    starter: `function merge(intervals) {
  // your code here
}
`,
    tests: [
      { call: `merge([[1, 3], [2, 6], [8, 10], [15, 18]])`, expected: [[1, 6], [8, 10], [15, 18]] },
      { call: `merge([[1, 4], [4, 5]])`, expected: [[1, 5]] },
      { call: `merge([[1, 4], [0, 4]])`, expected: [[0, 4]], hidden: true },
      { call: `merge([[1, 10], [2, 3], [4, 5]])`, expected: [[1, 10]], hidden: true },
      { call: `merge([])`, expected: [], hidden: true },
    ],
    hints: ['Sort by start.', 'Walk through: if the interval starts before the last merged one ends, extend the end; otherwise push it.'],
    solution: `function merge(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [start, end] of sorted) {
    const last = out[out.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else out.push([start, end]);
  }
  return out;
}
`,
    complexity: 'O(n log n) for the sort.',
  },
  {
    id: 'three-sum',
    title: '3Sum',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['two pointers', 'sorting'],
    topic: 'two-pointers',
    description: `Return all **unique** triplets \`[a, b, c]\` from the array with \`a + b + c === 0\`. Order of triplets doesn't matter, and no duplicate triplets.`,
    starter: `function threeSum(nums) {
  // your code here
}
`,
    tests: [
      { call: `threeSum([-1, 0, 1, 2, -1, -4])`, expected: [[-1, -1, 2], [-1, 0, 1]], compare: 'sorted' },
      { call: `threeSum([0, 1, 1])`, expected: [], compare: 'sorted' },
      { call: `threeSum([0, 0, 0, 0])`, expected: [[0, 0, 0]], compare: 'sorted', hidden: true },
      { call: `threeSum([-2, 0, 1, 1, 2])`, expected: [[-2, 0, 2], [-2, 1, 1]], compare: 'sorted', hidden: true },
    ],
    hints: ['Sort the array.', 'Fix one number, then use two pointers on the rest to find pairs that sum to its negative.', 'Skip duplicates for the fixed number and after finding a pair.'],
    solution: `function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y);
  const out = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    let l = i + 1;
    let r = a.length - 1;
    while (l < r) {
      const sum = a[i] + a[l] + a[r];
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        out.push([a[i], a[l], a[r]]);
        while (l < r && a[l] === a[l + 1]) l++;
        while (l < r && a[r] === a[r - 1]) r--;
        l++;
        r--;
      }
    }
  }
  return out;
}
`,
    complexity: 'O(n²) time.',
  },
  {
    id: 'coin-change',
    title: 'Coin Change',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['dynamic programming'],
    topic: 'dynamic-programming-basics',
    description: `Given coin values and an \`amount\`, return the **fewest coins** needed to make that amount, or \`-1\` if it can't be made. You have unlimited coins of each value.`,
    starter: `function coinChange(coins, amount) {
  // your code here
}
`,
    tests: [
      { call: `coinChange([1, 2, 5], 11)`, expected: 3 },
      { call: `coinChange([2], 3)`, expected: -1 },
      { call: `coinChange([1], 0)`, expected: 0, hidden: true },
      { call: `coinChange([186, 419, 83, 408], 6249)`, expected: 20, hidden: true },
    ],
    hints: ['dp[x] = fewest coins to make x. dp[0] = 0.', 'dp[x] = 1 + min(dp[x - coin]) over all coins that fit.'],
    solution: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let x = 1; x <= amount; x++) {
    for (const coin of coins) {
      if (coin <= x) dp[x] = Math.min(dp[x], dp[x - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
`,
    complexity: 'O(amount × coins) time, O(amount) space.',
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    group: 'dsa',
    difficulty: 'Medium',
    tags: ['graphs', 'BFS/DFS'],
    topic: 'graphs-bfs-dfs',
    description: `\`grid\` is a 2D array of \`'1'\` (land) and \`'0'\` (water). Count the islands: groups of land connected up, down, left or right.`,
    starter: `function numIslands(grid) {
  // your code here
}
`,
    tests: [
      { call: `numIslands([['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']])`, expected: 3 },
      { call: `numIslands([['1','1','1'],['0','1','0'],['1','1','1']])`, expected: 1 },
      { call: `numIslands([['0']])`, expected: 0, hidden: true },
      { call: `numIslands([['1','0','1','0','1']])`, expected: 3, hidden: true },
    ],
    hints: ['Loop over every cell. When you find unvisited land, count one island.', 'Then "sink" the whole island with DFS or BFS so you do not count it again.'],
    solution: `function numIslands(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const seen = grid.map((row) => row.map(() => false));
  let count = 0;
  function sink(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return;
    if (grid[r][c] !== '1' || seen[r][c]) return;
    seen[r][c] = true;
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1' && !seen[r][c]) {
        count++;
        sink(r, c);
      }
    }
  }
  return count;
}
`,
    complexity: 'O(rows × cols).',
  },
  {
    id: 'lru-cache',
    title: 'LRU Cache',
    group: 'dsa',
    difficulty: 'Hard',
    tags: ['design', 'hashing'],
    topic: 'hashing-map-set',
    description: `Design an \`LRUCache\` class with a \`capacity\`:

- \`get(key)\`: return the value, or \`-1\` if missing. Reading a key makes it the most recently used.
- \`put(key, value)\`: add or update. If the cache is over capacity, remove the **least recently used** key.

Both should be O(1). Hint: a JavaScript \`Map\` remembers insertion order.`,
    starter: `class LRUCache {
  constructor(capacity) {
    // your code here
  }
  get(key) {}
  put(key, value) {}
}
`,
    tests: [
      { call: `(() => { const c = new LRUCache(2); c.put(1, 1); c.put(2, 2); const a = c.get(1); c.put(3, 3); return [a, c.get(2), c.get(3)] })()`, expected: [1, -1, 3] },
      { call: `(() => { const c = new LRUCache(1); c.put('a', 1); c.put('b', 2); return [c.get('a'), c.get('b')] })()`, expected: [-1, 2] },
      { call: `(() => { const c = new LRUCache(2); c.put(1, 1); c.put(2, 2); c.put(1, 10); c.put(3, 3); return [c.get(1), c.get(2), c.get(3)] })()`, expected: [10, -1, 3], hidden: true },
      { call: `(() => { const c = new LRUCache(2); c.put(2, 1); c.put(1, 1); c.put(2, 3); c.put(4, 1); return [c.get(1), c.get(2)] })()`, expected: [-1, 3], hidden: true },
    ],
    hints: ['Store entries in a Map. The first key in a Map is the oldest.', 'On get or put of an existing key: delete it and set it again to move it to the end.', 'When size > capacity, delete map.keys().next().value.'],
    solution: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }
  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}
`,
    complexity: 'O(1) for get and put.',
  },
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    group: 'dsa',
    difficulty: 'Hard',
    tags: ['two pointers', 'arrays'],
    topic: 'two-pointers',
    description: `\`height\` is a bar chart of walls of width 1. How much rain water is trapped between the bars after it rains?`,
    starter: `function trap(height) {
  // your code here
}
`,
    tests: [
      { call: `trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])`, expected: 6 },
      { call: `trap([4, 2, 0, 3, 2, 5])`, expected: 9 },
      { call: `trap([])`, expected: 0, hidden: true },
      { call: `trap([3, 0, 3])`, expected: 3, hidden: true },
      { call: `trap([1, 2, 3, 4])`, expected: 0, hidden: true },
    ],
    hints: ['Water above a bar = min(tallest bar on the left, tallest on the right) − its height.', 'Use two pointers from both ends and move the side with the smaller max.'],
    solution: `function trap(height) {
  let l = 0;
  let r = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      leftMax = Math.max(leftMax, height[l]);
      water += leftMax - height[l];
      l++;
    } else {
      rightMax = Math.max(rightMax, height[r]);
      water += rightMax - height[r];
      r--;
    }
  }
  return water;
}
`,
    complexity: 'O(n) time, O(1) space.',
  },
]
