## Python Coding Problems
The Python coding questions most asked in interviews for developer and data roles. Try each one first, then compare with the Pythonic solution.
---
### ❓ 1. Reverse a String and Check Palindrome ⭐
```python
# Return True if the text is a palindrome, ignoring case, spaces and punctuation.
is_palindrome("A man, a plan, a canal: Panama")  # → True
is_palindrome("Python")  # → False
```
```python
def is_palindrome(text):
    clean = "".join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]
```
> Keep only letters and digits, lowercase them, and compare with the reversed string. O(n).
---
### ❓ 2. Count Character Frequency ⭐
```python
# Return a dict of character counts (ignore spaces).
char_count("hello world")  # → {'h': 1, 'e': 1, 'l': 3, 'o': 2, 'w': 1, 'r': 1, 'd': 1}
```
```python
def char_count(text):
    counts = {}
    for ch in text.replace(" ", ""):
        counts[ch] = counts.get(ch, 0) + 1
    return counts

# One-liner: dict(collections.Counter(text.replace(" ", "")))
```
> dict.get(ch, 0) avoids KeyError for the first occurrence.
---
### ❓ 3. Remove Duplicates, Keep Order ⭐
```python
dedupe([3, 1, 3, 2, 1])  # → [3, 1, 2]
```
```python
def dedupe(items):
    return list(dict.fromkeys(items))

# Manual version:
def dedupe_manual(items):
    seen, result = set(), []
    for x in items:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result
```
> dicts keep insertion order and unique keys, so dict.fromkeys is the shortest O(n) answer. list(set(items)) loses order.
---
### ❓ 4. Two Sum ⭐
```python
# Return indices of the two numbers that add up to target.
two_sum([2, 7, 11, 15], 9)  # → [0, 1]
```
```python
def two_sum(nums, target):
    seen = {}                       # value -> index
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []
```
> Store each number's index; for every number check if its partner was already seen. O(n) instead of O(n²).
---
### ❓ 5. Flatten a Nested List
```python
flatten([1, [2, [3, 4]], [5]])  # → [1, 2, 3, 4, 5]
```
```python
def flatten(items):
    result = []
    for x in items:
        if isinstance(x, list):
            result.extend(flatten(x))
        else:
            result.append(x)
    return result
```
> Recurse into lists and collect everything else.
---
### ❓ 6. Anagram Check
```python
is_anagram("listen", "silent")  # → True
is_anagram("rat", "car")  # → False
```
```python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)
```
> Same letters with the same counts. sorted(a) == sorted(b) also works in O(n log n).
---
### ❓ 7. FizzBuzz
```python
fizzbuzz(15)[-5:]  # → ['11', 'Fizz', '13', '14', 'FizzBuzz']
```
```python
def fizzbuzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result
```
> Check 15 first, otherwise multiples of both would print only "Fizz".
---
### ❓ 8. Second Largest Number
```python
second_largest([10, 20, 20, 5])  # → 10
second_largest([7, 7])  # → None
```
```python
def second_largest(nums):
    unique = sorted(set(nums), reverse=True)
    return unique[1] if len(unique) > 1 else None
```
> Remove duplicates first so 20 isn't counted twice. A single-pass version tracks first and second while looping.
---
### ❓ 9. Word Frequency, Top N ⭐
```python
top_words("the cat and the hat and the bat", 2)  # → [('the', 3), ('and', 2)]
```
```python
from collections import Counter

def top_words(text, n):
    return Counter(text.lower().split()).most_common(n)
```
> Counter.most_common handles counting and sorting.
---
### ❓ 10. Group Words by First Letter
```python
group_by_letter(["apple", "avocado", "banana", "cherry", "blueberry"])  # → {'a': ['apple', 'avocado'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```
```python
from collections import defaultdict

def group_by_letter(words):
    groups = defaultdict(list)
    for w in words:
        groups[w[0]].append(w)
    return dict(groups)
```
> defaultdict(list) creates an empty list the first time a letter appears.
---
### ❓ 11. Merge Two Dicts and Sum Values
```python
merge_sum({"a": 1, "b": 2}, {"b": 3, "c": 4})  # → {'a': 1, 'b': 5, 'c': 4}
```
```python
def merge_sum(d1, d2):
    result = dict(d1)
    for k, v in d2.items():
        result[k] = result.get(k, 0) + v
    return result

# Or: dict(Counter(d1) + Counter(d2))  (drops zero/negative totals)
```
> Copy the first dict so the input isn't mutated, then add values from the second.
---
### ❓ 12. Fibonacci With a Generator
```python
list(fib(8))  # → [0, 1, 1, 2, 3, 5, 8, 13]
```
```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b
```
> Tuple assignment updates both values at once; the generator produces numbers lazily.
---
### ❓ 13. Check Prime Numbers
```python
[n for n in range(20) if is_prime(n)]  # → [2, 3, 5, 7, 11, 13, 17, 19]
```
```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:          # only up to √n
        if n % i == 0:
            return False
        i += 1
    return True
```
> A factor larger than √n would pair with one smaller than √n, so checking up to √n is enough. O(√n).
---
### ❓ 14. Valid Parentheses
```python
is_valid("({[]})")  # → True
is_valid("([)]")  # → False
```
```python
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
```
> A list works as a stack: push openers, and each closer must match the last opener.
---
### ❓ 15. Rotate a List by K
```python
rotate([1, 2, 3, 4, 5], 2)  # → [4, 5, 1, 2, 3]
```
```python
def rotate(items, k):
    if not items:
        return items
    k %= len(items)
    return items[-k:] + items[:-k]
```
> Slicing makes it a one-liner; k %= len handles k larger than the list.
---
### ❓ 16. Find Missing Number
```python
# Numbers 1..n with one missing.
missing([1, 2, 4, 5, 6])  # → 3
```
```python
def missing(nums):
    n = len(nums) + 1
    return n * (n + 1) // 2 - sum(nums)
```
> The expected sum of 1..n is n(n+1)/2; the difference is the missing number.
---
### ✍️ Practice Task
- Solve each problem again without looking, then state its time and space complexity.
