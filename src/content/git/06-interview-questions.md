## Top Git Interview Questions
The most asked Git questions in developer interviews, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- What is Git? Git vs GitHub? → Git is a distributed version control system that tracks changes in code on your machine. GitHub is a cloud platform that hosts Git repositories and adds collaboration features like pull requests, issues and CI/CD.
- What are the three areas in Git? → Working directory (your files), staging area / index (changes prepared with git add), and the repository (committed history in .git).
- git fetch vs git pull? ⭐ → fetch downloads new commits from the remote but does not change your branch. pull = fetch + merge (or rebase) into your current branch.
- git merge vs git rebase? ⭐ → merge combines branches and creates a merge commit, keeping full history. rebase moves your commits on top of another branch, creating a clean straight history. Never rebase shared/public branches.
- git reset vs git revert? ⭐ → reset moves the branch pointer back and can remove commits from history (use only for local commits). revert creates a new commit that undoes a previous commit, safe for shared branches.
- reset --soft vs --mixed vs --hard? → --soft keeps changes staged, --mixed (default) keeps changes unstaged, --hard deletes the changes completely.
- What is git stash? → It saves uncommitted changes temporarily and cleans the working directory, so you can switch branches. git stash pop brings them back.
- What is a merge conflict? How do you resolve it? ⭐ → It happens when two branches change the same lines. Open the files, choose the right code between the conflict markers, remove the markers, then git add and commit (or continue the rebase).
- What is cherry-pick? → git cherry-pick <commit> copies a specific commit from another branch onto the current branch.
- What is a pull request? → A request to merge changes from one branch into another on GitHub/GitLab, where teammates review the code, CI runs tests, and then it is merged.
- What is .gitignore? → A file listing patterns of files Git should not track, like node_modules, .env and build folders.
- What is HEAD? What is detached HEAD? → HEAD points to the current commit/branch you are on. Detached HEAD means you checked out a specific commit, not a branch; new commits there can be lost unless you create a branch.
- How do you undo the last commit but keep the changes? → git reset --soft HEAD~1
- How do you change the last commit message? → git commit --amend -m "new message" (only if not pushed, or force-push carefully).
- What is git reflog? → A log of every place HEAD has pointed to. It helps recover "lost" commits after a bad reset or rebase.
- What branching strategy have you used? → Feature branching / GitHub Flow (feature branches + PRs into main) or Git Flow (main, develop, feature, release, hotfix branches). Explain the one used in your project.
- What is squash? → Combining multiple commits into one, using interactive rebase or "Squash and merge" on a PR, to keep history clean.
- git push --force vs --force-with-lease? → --force overwrites the remote branch blindly. --force-with-lease only overwrites if no one else pushed new commits, so it is safer.
### ✍️ Practice Task
- Answer all 18 questions out loud without looking.
- Create a merge conflict on purpose and resolve it.
