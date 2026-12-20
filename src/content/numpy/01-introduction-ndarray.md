## NumPy Introduction & the ndarray
NumPy is the foundation of data science in Python. Pandas, scikit-learn, TensorFlow and PyTorch are all built on its fast array.
---
### 🔹 NumPy ⭐
> NumPy (Numerical Python) is the core library for numerical computing in Python. Its main object, the ndarray, is a fast, fixed-type, multi-dimensional array, and NumPy provides vectorized math, broadcasting, linear algebra, random numbers and more, implemented in C.
```python
import numpy as np

arr = np.array([1, 2, 3, 4])
print(arr, type(arr))
print(arr * 2)          # math on every element, no loop
# [1 2 3 4] <class 'numpy.ndarray'>
# [2 4 6 8]
```
---
### 🔹 Why NumPy Is Faster Than Lists ⭐
- Contiguous memory → all items sit side by side in one block, so the CPU reads them efficiently
- One fixed dtype → no per-item type checks or Python object overhead
- Vectorized operations → loops run in compiled C, not the Python interpreter
- Less memory → a list stores pointers to separate Python objects; an array stores raw numbers
```python
import time

nums = list(range(1_000_000))
arr = np.arange(1_000_000)

t = time.perf_counter(); squares = [n * n for n in nums]; list_time = time.perf_counter() - t
t = time.perf_counter(); squares_np = arr * arr; np_time = time.perf_counter() - t
print("NumPy at least 5x faster:", list_time / np_time > 5)
# NumPy at least 5x faster: True
```
---
### 🔹 List vs ndarray
```python
[1, 2] + [3, 4]  # → [1, 2, 3, 4]
np.array([1, 2]) + np.array([3, 4])  # → array([4, 6])
[1, 2] * 2  # → [1, 2, 1, 2]
np.array([1, 2]) * 2  # → array([2, 4])
np.array([1, "a", 2.5])  # → array(['1', 'a', '2.5'], dtype='<U32')
```
| | Python list | NumPy array |
| Types | Mixed | One dtype (upcasts) |
| + operator | Concatenates | Adds element-wise |
| Speed | Slow for math | Fast, vectorized |
| Size | Grows easily (append) | Fixed size (new array to grow) |
| Dimensions | Nested lists | True n-dimensional |
---
### 🔹 Array Attributes ⭐
```python
m = np.array([[1, 2, 3], [4, 5, 6]])
m.ndim  # → 2
m.shape  # → (2, 3)
m.size  # → 6
m.dtype  # → dtype('int64')
m.itemsize  # → 8
m.nbytes  # → 48
```
- ndim = number of dimensions (axes), shape = size of each axis, size = total items
- NumPy 2 shows single values as np.int64(6) or np.float64(2.5) in the REPL; they behave like normal numbers
---
### 🔹 Dimensions
```python
scalar = np.array(7)                    # 0-D
vector = np.array([1, 2, 3])            # 1-D
matrix = np.array([[1, 2], [3, 4]])     # 2-D
tensor = np.zeros((2, 3, 4))            # 3-D: 2 blocks of 3 rows x 4 cols
print(scalar.ndim, vector.ndim, matrix.ndim, tensor.ndim, tensor.shape)
# 0 1 2 3 (2, 3, 4)
```
- Images are 3-D arrays (height, width, color channels); a batch of images is 4-D
---
### 🎯 Interview Questions
- What is NumPy? ⭐ → The core numerical library for Python, providing the fast multi-dimensional ndarray plus vectorized math, broadcasting, linear algebra and random tools.
- Why is NumPy faster than Python lists? ⭐ → Contiguous memory, a single fixed dtype, and vectorized loops written in C instead of Python bytecode.
- What is an ndarray? → NumPy's n-dimensional, homogeneous, fixed-size array object.
- Difference between shape, size and ndim? → shape is the length of each axis, size is the total number of elements, ndim is the number of axes.
- What happens if you create an array from mixed types? → NumPy upcasts to a common dtype, e.g. ints and floats become floats, anything with a string becomes strings.
- Why is NumPy important for machine learning? → Datasets, images and model weights are arrays; libraries like Pandas, scikit-learn and PyTorch use or mirror NumPy arrays.
### ✍️ Practice Task
- Compare the time of summing 10 million numbers with a loop, sum() and np.sum().
- Create a 3-D array and print its ndim, shape and size.
