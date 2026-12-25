# Setup Notes - Copilot Productivity Sprint

## Overview
This document records the environment setup for the Copilot Productivity Sprint. The goal is to prepare an IDE and an AI coding assistant, then compare solving the same coding tasks with and without AI support using productivity metrics such as time, lines of code, and quality.

## IDE
- Primary IDE: Visual Studio Code (VS Code) on a Chromebook with a Linux development environment.
- Holberton sandbox: Linux terminal with OpenVSCode Server available in the sandbox environment.
- Terminal: Bash.
- Note: In the Holberton sandbox terminal on December 24, 2026, the `code --version` command returned `command not found`, so the VS Code command line tool is not available inside that sandbox.

## AI Coding Assistant
- AI assistant used for experimentation: Microsoft Copilot on the web at copilot.com.
- AI assistant for the sprint comparison: GitHub Copilot, or a similar AI coding assistant, as allowed by the project instructions.
- Purpose: code suggestions, explanations, debugging help, and comparison against manual coding without AI support.
- Local VS Code extension status: not confirmed on December 24, 2026. The installation and configuration steps are documented below so the setup can be verified before the timed tasks.

## Extensions
Recommended VS Code extensions for this sprint:
- GitHub Copilot: AI code completion and suggestions in the editor.
- GitHub Copilot Chat: chat-based explanations, debugging, and code generation.
- Python: Python language support, running, and debugging.
- Pylance: Python language server, type checking, and IntelliSense.
- GitLens or built-in Git support: version control history and changes.
- WakaTime (optional): automatic time tracking for productivity measurement.

## Tool Versions
- Python: Python 3.9.5
- Git: git version 2.25.1
- Operating environment: Linux sandbox and Chromebook Linux development environment
- Shell: Bash
- Version control: Git and GitHub
- Repository: holbertonschool-ai4devs
- Directory: copilot_productivity_sprint

## Setup Steps
1. Open Visual Studio Code on the Chromebook.
2. Open the Extensions view in VS Code.
3. Search for GitHub Copilot and install the extension.
4. Search for GitHub Copilot Chat and install the extension.
5. Install the Python and Pylance extensions for Python development.
6. Sign in to GitHub in VS Code when prompted.
7. Enable GitHub Copilot for the workspace and confirm the Copilot icon is active in the status bar.
8. Clone the GitHub repository holbertonschool-ai4devs.
9. Create and open the copilot_productivity_sprint directory.
10. Verify Python with `python3 --version`.
11. Verify Git with `git --version`.
12. For manual tasks, disable or pause Copilot suggestions. For AI-assisted tasks, enable Copilot and record the difference.

## Verification
- Python version check completed in the sandbox: Python 3.9.5.
- Git version check completed in the sandbox: git version 2.25.1.
- Repository clone completed in the sandbox on December 24, 2026.
- Microsoft Copilot web chat was opened and tested on December 24, 2026.
- Before timed benchmark tasks, verify the VS Code Copilot extension is installed, signed in, and enabled, or record the similar AI assistant that will be used instead.

## Time Tracking and Testing
- Time tracking: stopwatch for each task, with optional WakaTime or Clockify.
- Metrics to record: start time, end time, total time, lines of code, errors, tests passed, and code quality notes.
- Testing tools: Python scripts, manual test cases, and pytest when appropriate.
- Workflow: solve each benchmark task without AI support and with AI support, then compare time, lines of code, quality, and reflection notes.

## Notes
- The same benchmark tasks, requirements, inputs, outputs, and acceptance criteria should be used for both manual and AI-assisted attempts.
- AI suggestions must be reviewed and tested before they are accepted.
- The person remains responsible for understanding, verifying, and explaining the final code.
