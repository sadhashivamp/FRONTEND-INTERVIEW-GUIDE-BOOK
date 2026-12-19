## Branching & Merging
Branches let every developer work on a feature or bug fix separately, without breaking the main code. When the work is ready, the branch is merged back.
---
### 🔹 Branch ⭐
> A branch is an independent line of development. Technically it is a lightweight movable pointer to a commit. Creating a branch lets us work on changes without affecting the main branch.
```bash
git branch                    # list local branches
git branch -a                 # include remote branches
git branch feature/cart       # create
git switch feature/cart       # switch (or: git checkout feature/cart)
git switch -c feature/search  # create + switch (or: git checkout -b)
git branch -d feature/cart    # delete merged branch
git branch -D feature/old     # force delete
git branch -m new-name        # rename current branch
```
---
### 🔹 Branch Naming Conventions
- feature/product-search
- bugfix/cart-total
- hotfix/payment-crash
- release/1.2.0
- Often with ticket IDs: feature/SIM-123-login-page
---
### 🔹 HEAD
> HEAD is a pointer to the commit you currently have checked out, usually the latest commit of the current branch. "Detached HEAD" means you checked out a commit directly instead of a branch.
---
### 🔹 git merge ⭐
> git merge combines the history of another branch into the current branch.
```bash
git switch main
git pull
git merge feature/cart
```
---
### 🔹 Fast-Forward vs Three-Way Merge
> A fast-forward merge happens when main has no new commits since the branch was created; Git just moves the main pointer forward (no merge commit). A three-way merge happens when both branches have new commits; Git creates a merge commit with two parents.
```bash
git merge --no-ff feature/cart   # always create a merge commit
```
---
### 🔹 Merge Conflict
> A conflict happens when the same lines were changed differently in both branches. Git stops and marks the conflicts; we fix them manually, then git add and git commit. (Details in the Advanced Git topic.)
```bash
git status          # shows conflicted files
# fix files
git add .
git commit          # completes the merge
git merge --abort   # cancel the merge
```
---
### 🔹 Viewing Branch History
```bash
git log --oneline --graph --all
git diff main..feature/cart   # changes between branches
```
---
### 🔹 Keep Your Branch Updated
> While working, regularly bring the latest main into your feature branch to reduce conflicts later.
```bash
git switch feature/cart
git fetch origin
git merge origin/main   # or: git rebase origin/main
```
---
### 🎯 Interview Questions
- What is a branch in Git? → An independent line of work; technically a lightweight pointer to a commit that moves forward as you commit.
- How do you create and switch to a new branch? → git switch -c feature/x (or git checkout -b feature/x).
- Difference between git switch and git checkout? → switch only changes branches; checkout is older and does many jobs (switch branches, restore files, check out commits). switch and restore split those jobs for clarity.
- Fast-forward merge vs three-way merge? → Fast-forward just moves the pointer when the target has no new commits; three-way creates a merge commit when both branches moved.
- What is HEAD? What is detached HEAD? → HEAD points to what you have checked out. Detached HEAD means it points to a commit, not a branch, so new commits aren't on any branch unless you create one.
- How do you keep a feature branch updated with main? → git fetch, then git merge origin/main or git rebase origin/main regularly.
### ✍️ Practice Task
- Create feature/cart, commit, merge into main with --no-ff and view the graph.
- Delete merged branches locally.
