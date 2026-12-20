## Useful Standard Library
Python's built-in modules save you from writing common code yourself. These are the ones used daily in data and backend work and in coding rounds.
---
### 🔹 collections ⭐
> collections provides specialised containers: Counter (count items), defaultdict (dict with a default value), deque (fast appends/pops at both ends), namedtuple (tuple with field names) and OrderedDict.
```python
from collections import Counter, defaultdict, deque, namedtuple

votes = Counter("aabbbc")
print(votes, votes.most_common(2), votes["z"])

graph = defaultdict(list)
graph["a"].append("b")          # no KeyError for a new key
print(dict(graph))

q = deque([1, 2, 3])
q.appendleft(0); q.append(4)
print(q.popleft(), q.pop(), q)  # O(1) at both ends (list.pop(0) is O(n))

window = deque(maxlen=3)        # keeps only the last 3 items
for n in range(6):
    window.append(n)
print(window)

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p.x, p[1], p._asdict())
# Counter({'b': 3, 'a': 2, 'c': 1}) [('b', 3), ('a', 2)] 0
# {'a': ['b']}
# 0 4 deque([1, 2, 3])
# deque([3, 4, 5], maxlen=3)
# 3 4 {'x': 3, 'y': 4}
```
---
### 🔹 itertools
```python
import itertools as it

print(list(it.chain([1, 2], [3])))
print(list(it.combinations("ABC", 2)))
print(list(it.permutations([1, 2, 3], 2))[:3])
print(list(it.product([0, 1], repeat=2)))
print(list(it.accumulate([1, 2, 3, 4])))
for key, group in it.groupby("aaabbc"):
    print(key, len(list(group)))
# [1, 2, 3]
# [('A', 'B'), ('A', 'C'), ('B', 'C')]
# [(1, 2), (1, 3), (2, 1)]
# [(0, 0), (0, 1), (1, 0), (1, 1)]
# [1, 3, 6, 10]
# a 3
# b 2
# c 1
```
- groupby only groups consecutive items: sort first if needed
---
### 🔹 functools
```python
from functools import reduce, partial, lru_cache

print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))
int_from_binary = partial(int, base=2)      # pre-fill some arguments
print(int_from_binary("1010"))
# 24
# 10
```
---
### 🔹 datetime ⭐
```python
from datetime import datetime, date, timedelta

d = datetime(2026, 12, 20, 9, 30)
print(d.strftime("%d %b %Y, %I:%M %p"))       # format → string
parsed = datetime.strptime("2026-12-25", "%Y-%m-%d")   # string → datetime
print((parsed - d).days, "days to go")
print(date(2026, 12, 20) + timedelta(days=30))
print(d.isoformat(), d.weekday())               # Monday = 0
# 20 Dec 2026, 09:30 AM
# 4 days to go
# 2027-01-19
# 2026-12-20T09:30:00 6
```
- strftime = string FROM time (format), strptime = string PARSE to time
- Use timezone-aware datetimes (zoneinfo.ZoneInfo("Asia/Kolkata")) when time zones matter
---
### 🔹 re (Regular Expressions)
```python
import re

text = "Call 98765-43210 or 91234-56789, email chinna@pps.com"
print(re.findall(r"\d{5}-\d{5}", text))
m = re.search(r"([\w.]+)@([\w.]+)", text)
print(m.group(1), m.group(2))
print(re.sub(r"\d", "*", "pin 5000"))
print(bool(re.fullmatch(r"[A-Z]{5}\d{4}[A-Z]", "ABCDE1234F")))   # PAN format
# ['98765-43210', '91234-56789']
# chinna pps.com
# pin ****
# True
```
| Pattern | Meaning |
| \d \w \s | digit, word char, whitespace |
| . | any char except newline |
| * + ? {n,m} | 0+, 1+, 0 or 1, n to m times |
| ^ $ | start, end |
| [abc] [^abc] | one of, none of |
| ( ) | capture group |
---
### 🔹 math, statistics & random
```python
import math, statistics, random

print(math.ceil(4.1), math.floor(4.9), math.isclose(0.1 + 0.2, 0.3))
print(statistics.mean([2, 4, 6]), statistics.median([3, 1, 2]), statistics.mode([1, 1, 2]))
random.seed(42)                    # reproducible results
print(random.randint(1, 6), random.choice(["a", "b", "c"]))
# 5 4 True
# 4 2 1
# 6 a
```
---
### 🔹 heapq (Priority Queue)
```python
import heapq

nums = [5, 1, 8, 3, 9]
print(heapq.nlargest(2, nums), heapq.nsmallest(2, nums))
heap = []
for n in nums:
    heapq.heappush(heap, n)        # min-heap
print(heapq.heappop(heap), heapq.heappop(heap))
# [9, 8] [1, 3]
# 1 3
```
---
### 🔹 logging (Instead of print)
```py
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger(__name__)
log.info("Pipeline started")
log.warning("Missing values found: %d", 12)
log.error("Failed to load file")
```
---
### 🎯 Interview Questions
- What is Counter? → A dict subclass that counts hashable items, with most_common() and arithmetic between counters.
- defaultdict vs dict.get? → defaultdict creates a default value automatically for missing keys (list, int...), handy for grouping and counting.
- Why use deque instead of list for a queue? → deque appends and pops at both ends in O(1); list.pop(0) is O(n).
- Difference between strftime and strptime? → strftime formats a datetime into a string; strptime parses a string into a datetime.
- Difference between re.match, re.search and re.findall? → match checks only at the start, search finds the first match anywhere, findall returns all matches.
- How do you get the top 3 largest numbers efficiently? → heapq.nlargest(3, nums), O(n log k).
- Why use logging instead of print? → Levels, timestamps, output to files and the ability to turn messages on/off without editing code.
### ✍️ Practice Task
- Find the 3 most common words in a paragraph using Counter.
- Extract all email addresses from a text with re.findall.
