## Undoing Changes: restore, reset, revert, stash
Everyone makes mistakes in Git. Knowing the right undo command for each situation is a very common interview topic.
---
### 🔹 Discard Changes in a File (not staged)
> git restore throws away uncommitted changes in the working directory and brings the file back to the last committed version.
```bash
git restore src/App.jsx
git restore .          # all files (careful!)
```
---
### 🔹 Unstage a File
```bash
git restore --staged src/App.jsx   # keep changes, remove from staging
```
---
### 🔹 Amend the Last Commit
> git commit --amend replaces the last commit with a new one, to change the message or add forgotten files. Only do this before pushing.
```bash
git add forgotten-file.js
git commit --amend -m "feat: add cart page"
```
---
### 🔹 git reset ⭐
> git reset moves the current branch pointer (HEAD) back to an earlier commit, removing the later commits from the branch history. The mode decides what happens to the changes.
```bash
git reset --soft HEAD~1   # undo commit, keep changes STAGED
git reset --mixed HEAD~1  # (default) undo commit, keep changes UNSTAGED
git reset --hard HEAD~1   # undo commit and DELETE the changes ⚠️
```
| Mode | Commit removed | Staging | Working files |
| --soft | ✅ | Kept | Kept |
| --mixed | ✅ | Cleared | Kept |
| --hard | ✅ | Cleared | Deleted |
- Use reset only on local commits that are not pushed.
---
### 🔹 git revert ⭐
> git revert creates a new commit that undoes the changes of an earlier commit. History is not rewritten, so it is safe for shared branches like main.
```bash
git revert 4f2a9c1
```
---
### ⚖️ reset vs revert
| | reset | revert |
| How | Moves branch back | Adds an undo commit |
| Rewrites history | ✅ Yes | ❌ No |
| Safe after push | ❌ No | ✅ Yes |
---
### 🔹 git stash ⭐
> git stash temporarily saves uncommitted changes and cleans the working directory, so we can switch branches or pull. Later we bring the changes back.
```bash
git stash                      # save changes
git stash push -m "wip: cart"  # with a name
git stash list                 # see all stashes
git stash pop                  # apply and remove latest
git stash apply stash@{1}      # apply but keep it
git stash drop stash@{0}       # delete one
git stash -u                   # include untracked files
```
---
### 🔹 git reflog (Recovery) ⭐
> git reflog records every movement of HEAD, even after reset or rebase. We can use it to find and restore "lost" commits.
```bash
git reflog
git reset --hard HEAD@{2}   # go back to that state
```
---
### 🔹 Remove a File from Git but Keep It Locally
```bash
git rm --cached .env
echo ".env" >> .gitignore
```
---
### 🔹 Which Command Should I Use?
- Changed a file, want old version → git restore file
- Added to staging by mistake → git restore --staged file
- Wrong last commit message (not pushed) → git commit --amend
- Undo local commits → git reset (--soft / --mixed / --hard)
- Undo a pushed commit → git revert
- Need to switch branch with unfinished work → git stash
- Lost commits → git reflog
---
### 🎯 Interview Questions
- Difference between reset --soft, --mixed and --hard? ⭐ → All move the branch back. --soft keeps changes staged, --mixed keeps them unstaged, --hard throws them away.
- Difference between reset and revert? Which is safe after push? → reset rewrites history by moving the branch back; revert adds a new commit that undoes changes. revert is safe after push.
- What is git stash? stash pop vs stash apply? → It shelves uncommitted changes. pop applies the latest stash and removes it; apply applies it but keeps it in the list.
- How do you undo the last commit but keep the changes? → git reset --soft HEAD~1 (staged) or git reset HEAD~1 (unstaged).
- How do you recover a commit after git reset --hard? → Find its hash in git reflog, then git reset --hard <hash> or create a branch from it.
- How do you stop tracking a file that was already committed? → git rm --cached file, add it to .gitignore, and commit.
### ✍️ Practice Task
- Make 3 commits, then try each reset mode and observe the files.
- Revert a commit and check git log.
