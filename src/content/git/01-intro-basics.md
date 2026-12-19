## Git Introduction & Basic Commands
Git tracks every change in your code, lets you go back in time, and lets many developers work on the same project safely. It is used in every software company.
---
### 🔹 Version Control System (VCS)
> A version control system records changes to files over time, so we can see who changed what and when, go back to older versions, and work in parallel with other developers.
---
### 🔹 Git ⭐
> Git is a free, open-source distributed version control system created by Linus Torvalds in 2005. "Distributed" means every developer has the full repository history on their own machine, so most operations are fast and work offline.
---
### 🔹 Git vs GitHub
> Git is the version control tool that runs on your computer. GitHub (or GitLab, Bitbucket) is an online hosting service for Git repositories with collaboration features: pull requests, code review, issues and CI/CD.
---
### 🔹 Three Areas of Git ⭐
> Git has three main areas: the working directory (files you edit), the staging area / index (changes you selected for the next commit with git add), and the local repository (.git folder, where commits are saved with git commit).
```text
Working Directory --git add--> Staging Area --git commit--> Local Repo --git push--> Remote (GitHub)
```
---
### 🔹 Setup
```bash
git config --global user.name "Sadha Shivam"
git config --global user.email "you@example.com"
git config --list
```
---
### 🔹 Basic Commands ⭐
```bash
git init                        # create a new repo in this folder
git clone <url>                 # copy a remote repo
git status                      # see changed / staged files
git add file.js                 # stage one file
git add .                       # stage all changes
git commit -m "feat: add cart"  # save a snapshot
git log --oneline               # history
git diff                        # unstaged changes
git diff --staged               # staged changes
git show <commit>               # details of a commit
```
---
### 🔹 Commit
> A commit is a snapshot of the staged changes at a point in time, with a unique ID (SHA hash), author, date and message. Commits form the project history.
- Write clear messages: what and why (feat:, fix:, refactor:)
- Make small, focused commits
---
### 🔹 .gitignore
> .gitignore lists files and folders Git should not track, like dependencies, build output and secrets.
```text
node_modules/
dist/
.next/
.env
.env.local
*.log
.DS_Store
```
---
### 🔹 File States
- Untracked → new file Git doesn't know yet
- Modified → changed but not staged
- Staged → added, ready for commit
- Committed → saved in the repository
---
### 🎯 Interview Questions
- What is Git? Why is it called distributed? → A version control system. It's distributed because every clone has the full history, so you can commit, branch and view history offline.
- Difference between Git and GitHub? → Git is the tool on your machine; GitHub is a hosting service for Git repos with PRs, reviews, issues and CI.
- Explain working directory, staging area and repository. → You edit files in the working directory, choose changes with git add into the staging area, and save them as a commit in the repository with git commit.
- What does git add do? Why is there a staging area? → It stages changes for the next commit. The staging area lets you build focused commits from only some of your changes.
- What is a commit? What makes a good commit message? → A snapshot with a unique hash, author and message. A good message is short, says what changed and why, often with a prefix like feat: or fix:.
- What is .gitignore? What should be in it? → A list of paths Git shouldn't track: node_modules, build output (dist, .next), .env secrets, logs and OS files.
### ✍️ Practice Task
- Create a repo, make 3 commits, and view them with git log --oneline.
- Add a proper .gitignore to your React project.
