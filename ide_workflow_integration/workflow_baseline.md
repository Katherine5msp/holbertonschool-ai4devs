# Workflow Baseline

## Current IDE Setup
- Primary IDE: Visual Studio Code (VS Code) on a Chromebook with a Linux development environment.
- Holberton sandbox: Linux terminal, Bash, OpenVSCode Server environment.
- Languages and tools: Python 3.9.5, Git 2.25.1, GitHub, Markdown, HTML, CSS, and JavaScript.
- AI assistants: Muse, ChatGPT, and Microsoft Copilot on the web. GitHub Copilot extension status in VS Code is not confirmed yet.
- Extensions to verify or use in VS Code: GitHub Copilot, GitHub Copilot Chat, Python, Pylance, Prettier, and ESLint.

## Current Workflow
- Read project instructions and resources before starting a task.
- Work in the Holberton sandbox terminal one command at a time and verify each result before continuing.
- Draft Markdown files, review the full text, then write the approved version to the project directory.
- Verify line counts, section counts, and required labels with terminal commands.
- Commit each completed task separately. Push and checker runs are separate final steps.

## Pain Points
- Sandbox reconnects can return the shell to /root, so files can land in the wrong folder if the working directory is not checked first.
- Long terminal pastes can fail silently, so file content must be verified with line and section counts.
- Fresh sandboxes do not keep git identity, which can create commits with the wrong author if identity is not set first.
- Checker requirements can demand exact file names, headings, or labels that are easy to miss in a first draft.
- Dense resource lists are hard to concentrate on under time pressure, so short summaries and one idea at a time work better.
- Using several AI assistants can add coordination work instead of reducing workload if each tool has a different context.

## Productivity Metrics
- Time per task: minutes from starting a task to a verified commit, with a target of 15-30 minutes for small documentation tasks.
- Bug fix rate: number of checker or test failures fixed per task, and time from first failure to passing result.
- Commits per week: actual number of task commits pushed to GitHub each week, recorded from git log.
- Checker pass rate: percentage of tasks that pass the checker on the first run after pushing.
- Verification time: minutes spent checking AI suggestions, line counts, sections, and file locations before commit.

## Baseline Analysis
- The current workflow is careful and verification-based, which protects accuracy but can be slow when setup steps repeat in every fresh sandbox.
- The biggest productivity gaps are repeated environment setup, terminal paste verification, and finding exact checker requirements early.
- AI assistance helps most with drafting, summarizing resources, and checking structure, while final verification remains manual.

## Improvement Opportunities
- Create reusable templates for Markdown project files with required headings and labels.
- Automate repeated checks for line counts, section counts, and required keywords.
- Configure AI assistants in the IDE for language-specific help in Python, HTML, CSS, and JavaScript.
- Track time, commits, checker results, and bug fixes in one simple table for each project.
- Keep the person in control of approval, push, and checker steps.
