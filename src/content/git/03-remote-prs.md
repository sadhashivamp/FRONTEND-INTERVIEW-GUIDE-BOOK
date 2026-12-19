## Remote Repositories, GitHub & Pull Requests
A remote is a copy of the repository hosted on a server like GitHub. Teams push their work there, review it with pull requests, and pull each other's changes.
---
### 🔹 Remote Repository
> A remote is a version of the repository stored on another server (GitHub, GitLab, Bitbucket). origin is the default name for the remote you cloned from.
```bash
git remote -v                                                        # list remotes
git remote add origin https://github.com/sadhashivamp/pps-store.git
git clone https://github.com/user/repo.git                           # copy a remote repo locally
```
---
### 🔹 git push
> git push uploads your local commits to the remote branch.
```bash
git push -u origin feature/cart   # first push, sets upstream
git push                          # later pushes
```
---
### 🔹 git fetch vs git pull ⭐
> git fetch downloads new commits and branches from the remote but does not change your working files or current branch. git pull runs fetch and then merges (or rebases) the remote changes into your current branch.
```bash
git fetch origin
git pull origin main
git pull --rebase origin main   # cleaner history
```
---
### 🔹 Tracking Branches
> A tracking (upstream) branch links your local branch to a remote branch, so git push / git pull know where to go. git status then shows "ahead" / "behind" counts.
---
### 🔹 Pull Request (PR) ⭐
> A pull request is a request on GitHub to merge one branch into another (usually feature → main). Teammates review the code, leave comments, CI runs tests, and after approval the PR is merged.
---
### 🔹 Typical PR Workflow
1. git checkout main && git pull
1. git checkout -b feature/product-search
1. Code → git add . → git commit -m "feat: product search"
1. git push -u origin feature/product-search
1. Open PR on GitHub with description and screenshots
1. Fix review comments → push again (PR updates automatically)
1. Merge (merge commit / squash / rebase) → delete branch
---
### 🔹 Merge Options on GitHub
- Create a merge commit → keeps all commits + a merge commit
- Squash and merge → all PR commits become one commit on main (clean)
- Rebase and merge → replays commits on main without a merge commit
---
### 🔹 Fork vs Clone
> Clone copies a repository to your computer. Fork copies a repository to your own GitHub account (used to contribute to projects you can't push to), then you clone your fork.
---
### 🔹 Code Review Good Practices
- Keep PRs small and focused
- Write a clear title and description (what, why, how to test)
- Link the ticket (JIRA)
- Respond to every comment; don't take feedback personally
---
### 🔹 CI/CD with GitHub Actions
> GitHub Actions runs workflows automatically on events like push or pull request: install, lint, test, build and deploy.
---
### 🔹 SSH vs HTTPS
> Repos can be connected by HTTPS (username + personal access token) or SSH (key pair, no password every time).
---
### 🎯 Interview Questions
- Difference between git fetch and git pull? ⭐ → fetch downloads remote changes without touching your branch; pull is fetch plus merge (or rebase) into your current branch.
- What is origin? → The default name for the remote repository you cloned from.
- What is a pull request? Explain your PR workflow. → A request to merge a branch, reviewed by teammates with CI checks. Workflow: update main, create a feature branch, commit, push, open the PR, address review, merge and delete the branch.
- Squash and merge vs merge commit? → Squash turns all PR commits into one clean commit on main; a merge commit keeps every commit plus a merge commit.
- Fork vs clone? → A fork is a copy under your GitHub account; a clone is a local copy on your computer.
- What happens if your push is rejected? → The remote has commits you don't have. Run git pull --rebase (or pull and merge), fix any conflicts, then push again. Don't force-push shared branches.
### ✍️ Practice Task
- Push PPS Store to GitHub and open a PR from a feature branch.
- Add a GitHub Action that runs npm test on every PR.
