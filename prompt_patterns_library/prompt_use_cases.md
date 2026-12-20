# Prompt Use Cases

## 1. Code Quality

### Refactoring
- **Goal:** Improve the structure of existing code without changing its behavior.
- **Input:** Existing code and the constraints it must keep (language, style rules, behavior).
- **Output:** Refactored code plus a short list of what changed and why.

### Code Review
- **Goal:** Find bugs, style issues, and risks in a change before it is merged.
- **Input:** A code diff or a complete file.
- **Output:** Findings grouped by severity, each with the line it refers to.

### Naming and Readability
- **Goal:** Make unclear code easier to read through better names and comments.
- **Input:** Code with unclear variable, function, or file names.
- **Output:** A renamed version with a brief rationale for each new name.

## 2. Debugging

### Error Diagnosis
- **Goal:** Explain why a program failed and where the failure starts.
- **Input:** The error message or traceback and the code that produced it.
- **Output:** The root cause in plain language and a proposed fix.

### Fix Validation
- **Goal:** Prove that a fix actually works instead of assuming it does.
- **Input:** The fixed code and a set of test cases.
- **Output:** Input / Expected / Actual results for each test case.

### Minimal Reproduction
- **Goal:** Isolate a bug so it can be studied without unrelated code.
- **Input:** A failing program and the steps that trigger the failure.
- **Output:** The smallest example that still reproduces the failure.

## 3. Documentation

### README Generation
- **Goal:** Document a project so a new reader can set it up and use it.
- **Input:** The repository structure and the purpose of the project.
- **Output:** A README with setup, usage, and file descriptions.

### Code Explanation
- **Goal:** Explain code plainly, one idea at a time.
- **Input:** A code snippet and the reader's level.
- **Output:** A step-by-step explanation of what the code does and why.

### Translation of Documents
- **Goal:** Translate a document faithfully, preserving terms, names, and amounts.
- **Input:** The source document and the target language.
- **Output:** The translated text, with any ambiguities flagged instead of guessed.

## 4. Testing

### Test Case Design
- **Goal:** Cover normal cases and edge cases before writing tests.
- **Input:** A function specification.
- **Output:** A table of test cases with the expected result for each.

### Assertion Writing
- **Goal:** Verify behavior directly in code.
- **Input:** A function and the cases it must satisfy.
- **Output:** Assertion statements that pass only when the behavior is correct.

### Exam Self-Testing
- **Goal:** Practice recall from study material.
- **Input:** A review document and the scope to cover.
- **Output:** Questions with the answers kept separate, so recall comes first.

## 5. Communication / Productivity

### Bulk Email Cleanup Triage
- **Goal:** Sort a large inbox into safe keep/trash batches.
- **Input:** Sender counts, protected senders, and rules such as never deleting messages with attachments.
- **Output:** Batches with counts, with record-like exceptions held back for review.

### Study Audio Summary
- **Goal:** Turn a document into review material that can be listened to.
- **Input:** A document and the requested scope (full text, or questions and answers only).
- **Output:** An audio script that follows the document's order.

### Task Breakdown One by One
- **Goal:** Build a project in verified steps instead of all at once.
- **Input:** The task instructions.
- **Output:** One command at a time, its expected result, verification, then the next step.
