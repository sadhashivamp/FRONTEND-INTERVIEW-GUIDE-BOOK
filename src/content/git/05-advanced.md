## Git Advanced: Rebase, Cherry-pick & Workflows
These commands keep history clean and help in real team work: updating branches, moving specific fixes, and following a branching strategy.
---
### 🔹 Rebase ⭐
> git rebase moves (replays) the commits of your branch on top of another branch's latest commit. It creates a clean, straight history without merge commits, but it rewrites commit IDs.
```bash
git checkout feature/cart
git rebase main          # put my commits on top of latest main
# if conflicts: fix files → git add . → git rebase --continue
git rebase --abort       # cancel the rebase
```
- ⚠️ Golden rule: never rebase commits that are already pushed and used by others.
---
### ⚖️ Merge vs Rebase
| | Merge | Rebase |
| History | Keeps all history + merge commit | Clean, linear |
| Rewrites commits | ❌ No | ✅ Yes |
| Safe on shared branches | ✅ | ❌ |
| Use for | Merging PRs into main | Updating your local feature branch |
---
### 🔹 Interactive Rebase (Squash, Reword, Drop)
> git rebase -i lets us edit the last commits: squash many small commits into one, change messages, reorder or delete commits, before opening a PR.
```bash
git rebase -i HEAD~3
# pick   a1b2c3 add cart slice
# squash d4e5f6 fix typo
# squash g7h8i9 fix lint
```
---
### 🔹 Cherry-pick ⭐
> git cherry-pick copies one specific commit from another branch and applies it on the current branch, creating a new commit. Useful for applying a hotfix to a release branch.
```bash
git checkout release/1.2
git cherry-pick 4f2a9c1
```
---
### 🔹 Merge Conflicts ⭐
> A merge conflict happens when Git cannot automatically combine changes, usually because two branches edited the same lines. Git marks the conflict in the file and waits for us to choose.
```text
<<<<<<< HEAD
const price = 999;
=======
const price = 899;
>>>>>>> feature/discount
```
- Steps: edit file → keep correct code → remove markers → git add → git commit (or git rebase --continue)
- VS Code shows Accept Current / Incoming / Both buttons
---
### 🔹 Tags (Releases)
```bash
git tag -a v1.0.0 -m "First release"
git push origin v1.0.0
```
---
### 🔹 Branching Strategies ⭐
> A branching strategy is a team rule for how branches are created, named and merged.
- GitHub Flow → main is always deployable; create feature branches, open PRs, merge to main. Simple, great for continuous deployment.
- Git Flow → main (production), develop (integration), feature/*, release/*, hotfix/*. Good for planned versioned releases.
- Trunk-Based → everyone merges small changes into main very often, using feature flags.
---
### 🔹 Commit Message Convention
```text
feat: add product search
fix: correct cart total calculation
refactor: move api calls to RTK Query
docs: update README
test: add cart slice tests
```
---
### 🔹 Useful Extras
- git bisect → binary search to find the commit that introduced a bug
- git blame file.js → who changed each line and when
- Git hooks (Husky) → run lint/tests before commit or push
---
### 🎯 Interview Questions
- Difference between merge and rebase? When to use each? ⭐ → Merge joins histories with a merge commit and rewrites nothing; rebase replays your commits on top of another branch for a linear history. Rebase your local feature branch; merge into shared branches.
- What is the golden rule of rebasing? → Never rebase commits that others already have (pushed shared branches), because it rewrites their IDs.
- What is cherry-pick and when would you use it? → Copying one commit onto the current branch, e.g. bringing a hotfix from main into a release branch.
- How do you resolve a merge conflict? → Open the conflicted files, keep the correct code, remove the markers, git add, then commit or git rebase --continue.
- How do you squash commits? → git rebase -i HEAD~N and mark commits as squash, or use "Squash and merge" on the PR.
- Explain the branching strategy used in your project. → Describe yours, e.g. GitHub Flow: feature branches named with ticket IDs, PRs with review and CI, squash-merge into main, auto-deploy from main.
### ✍️ Practice Task
- Rebase a feature branch on main and resolve a conflict.
- Squash 3 commits with interactive rebase.
