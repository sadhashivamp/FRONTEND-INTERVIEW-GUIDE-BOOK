## Top NumPy Interview Questions
The NumPy questions asked most in data analyst, data scientist and ML interviews, with short answers.
---
### 🎯 Interview Questions
- What is NumPy and why is it used? ⭐ → The core numerical library for Python providing the fast ndarray, vectorized math, broadcasting, linear algebra and random numbers. It underpins Pandas, scikit-learn and deep-learning libraries.
- Why is a NumPy array faster than a Python list? ⭐ → Contiguous memory, a single fixed dtype, and loops executed in compiled C (vectorization) instead of the Python interpreter.
- What is broadcasting? ⭐ → Rules that let NumPy operate on arrays of different shapes by virtually stretching dimensions of size 1, comparing shapes from the right.
- Difference between a view and a copy? ⭐ → A view shares data with the original (slicing, reshape); a copy owns its data (fancy/boolean indexing, .copy()).
- What does axis=0 and axis=1 mean? ⭐ → axis=0 works down the rows (result per column); axis=1 works across columns (result per row).
- Difference between np.arange and np.linspace? → arange uses a step and excludes the end; linspace uses a count of points and includes the end.
- Difference between flatten and ravel? → flatten returns a copy; ravel returns a view when possible.
- Difference between * and @? → * is element-wise; @ is matrix multiplication.
- What is vectorization? → Expressing operations on whole arrays instead of explicit loops, so the work runs in optimized C.
- How do you filter an array by a condition? → Boolean indexing: arr[arr > 5], combining conditions with &, | and ~.
- How do you handle NaN values? → Detect with np.isnan, use nan-aware functions (np.nanmean), or replace with np.nan_to_num / np.where.
- What is the shape of the result of (3, 1) + (1, 4)? → (3, 4), both arrays broadcast.
- How do you reshape an array? → arr.reshape(new_shape); total size must stay the same; -1 infers one dimension.
- How do you stack arrays? → np.vstack (rows), np.hstack (columns), np.concatenate(axis=...), np.stack (new axis).
- What does np.where do? → Returns indexes where a condition is True, or with three arguments chooses element-wise between two values.
- How do you generate reproducible random numbers? → rng = np.random.default_rng(seed) and use rng.random, rng.integers, rng.normal.
- How do you find unique values and their counts? → np.unique(arr, return_counts=True).
- What is a ufunc? → A universal function that operates element-wise in compiled code, such as np.add, np.sqrt or np.exp.
- How do you get the index of the maximum value? → arr.argmax() (with axis= for each row/column).
- How do you save and load arrays? → np.save / np.load for binary .npy files; np.savetxt / np.loadtxt for text.
- What is the difference between np.array and np.asarray? → np.array copies by default; np.asarray avoids copying if the input is already an array of the right dtype.
- How do NumPy and Pandas relate? → Pandas Series and DataFrames are built on NumPy arrays and add labels, mixed column types and data-wrangling tools; df.to_numpy() gives the array back.
### ✍️ Practice Task
- Answer each question out loud with a one-line code example.
