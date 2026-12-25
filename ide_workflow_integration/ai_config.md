# AI Assistant Configuration

## Overview
This document describes the AI assistant configuration for the IDE Workflow Integration project.
The goal is to set up AI-powered workflows in the IDE with clear language-specific rules and specialized workflows for code review and documentation.

## IDE and AI Assistants
- IDE: Visual Studio Code (VS Code) on a Chromebook with a Linux development environment.
- Holberton sandbox: Linux terminal, Bash, OpenVSCode Server environment.
- AI assistants: Muse, ChatGPT, and Microsoft Copilot on the web.
- GitHub Copilot: configuration is documented for VS Code, extension status to verify before timed work.
- Configuration file: .copilot-settings.yaml in the ide_workflow_integration directory.

## Language-Specific Rules
- Python: use PEP 8 style, Black formatting, type hints, clear function names, and docstrings for public functions.
- JavaScript: use Airbnb style, semicolons, const and let instead of var, and clear event handler names.
- HTML: use semantic elements, accessible labels, and descriptive alt text for images.
- CSS: use consistent class names, responsive layout, and readable color contrast.
- Markdown: use clear headings, short paragraphs, and verified line and section counts for project files.

## Specialized AI Workflows
- Code review workflow: check security, performance, readability, error handling, and test coverage before accepting AI suggestions.
- Documentation generator workflow: draft README files, setup notes, and function documentation, then review every line for accuracy.
- Debugging workflow: explain the error in plain words, identify the smallest fix, and verify the result in the terminal.
- Test suggestion workflow: propose edge cases and acceptance tests, then run the tests before commit.

## Configuration File
- File name: .copilot-settings.yaml
- Location: ide_workflow_integration directory, the project root for this project.
- Format: YAML with languages, workflows, productivity, and verification settings.
- Languages included: Python, JavaScript, HTML, CSS, and Markdown.
- Workflows included: code_review, documentation_generator, debugging, and test_suggestions.

## Setup Steps
1. Open Visual Studio Code and open the holbertonschool-ai4devs repository.
2. Open the Extensions view and install GitHub Copilot and GitHub Copilot Chat.
3. Sign in to GitHub in VS Code and enable Copilot for the workspace.
4. Confirm .copilot-settings.yaml exists in the ide_workflow_integration directory.
5. Test Copilot with a small Python function and a small JavaScript function.
6. Review every AI suggestion for security, performance, and readability before accepting it.

## Verification
- Check that ai_config.md exists in the ide_workflow_integration directory.
- Check that .copilot-settings.yaml exists in the ide_workflow_integration directory.
- Verify language-specific rules for Python and JavaScript are present in the config file.
- Verify at least one specialized AI workflow, code_review, is enabled in the config file.
- Record time, checker results, and accepted or rejected AI suggestions for productivity measurement.

## Notes
- AI suggestions must be reviewed and tested before they are accepted.
- The person remains responsible for understanding, verifying, and explaining the final code.
- Keep private information, passwords, and tokens out of configuration files and prompts.
