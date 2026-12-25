# Benchmark Tasks - Copilot Productivity Sprint

## Overview
This document defines three varied benchmark coding tasks for comparing manual coding and AI-assisted coding in the Copilot Productivity Sprint.
Each task is designed to be solvable in 15-30 minutes in Python, with clear requirements, inputs, outputs, and acceptance criteria.

## Methodology
- Solve each task without AI support and with GitHub Copilot or a similar AI coding assistant.
- Record time, lines of code, errors, tests passed, and code quality notes for each attempt.
- Use the same requirements, inputs, outputs, and acceptance criteria for both attempts.
- Note the learning effect: solving a task a second time can be faster because the problem is already familiar, so record attempt order and interpret time differences with care.

## Task 1 - Online Activity Analyzer
**Category**: Data processing, cyberspace behavior
**Estimated Time**: 15-30 minutes
**Language**: Python
**Requirements**: Implement a Python program that reads sample online activity records and summarizes activity patterns without identifying or watching real people. Count activities by type, find the most active hour, and calculate the percentage of activities in each category.
**Inputs**: A list of sample activity records, each with user_id, activity_type, hour, and duration_minutes. Example: [{"user_id": "u1", "activity_type": "reading", "hour": 9, "duration_minutes": 20}]
**Outputs**: A summary dictionary or printed report with total activities, counts by activity_type, most active hour, total duration, and percentage by category.
**Acceptance Criteria**:
- Returns correct counts by activity_type for the sample data.
- Returns the correct most active hour, or None for an empty list.
- Handles an empty input list without crashing.
- Percentages add up to approximately 100 percent when records exist.
- Uses sample data only and does not collect personal data.

## Task 2 - Password Security Validator
**Category**: Validation and rules, cybersecurity
**Estimated Time**: 15-30 minutes
**Language**: Python
**Requirements**: Implement a Python function that checks password strength and explains each result in plain, respectful words without shaming the person. Check length, uppercase, lowercase, number, and special character.
**Inputs**: A password string. Example: "River2026#"
**Outputs**: A result with is_valid, strength level (weak, medium, or strong), score, and a list of clear improvement messages.
**Acceptance Criteria**:
- Returns weak for passwords shorter than 8 characters.
- Returns strong only when length and character variety requirements are met.
- Gives specific, plain-language feedback for each missing requirement.
- Handles empty input without crashing.
- Does not store, print, or log the original password in the output.

## Task 3 - Suspicious Transaction Detector
**Category**: Detection logic, fraud alerts
**Estimated Time**: 15-30 minutes
**Language**: Python
**Requirements**: Implement a Python program that reviews sample transactions and flags transactions for human review when they match clear risk rules, such as a very high amount, many transactions in a short time, or a location change. A flag means review, not accusation.
**Inputs**: A list of sample transactions, each with transaction_id, user_id, amount, hour, and location. Example: [{"transaction_id": "t1", "user_id": "u1", "amount": 950, "hour": 2, "location": "San Juan"}]
**Outputs**: A list of flagged transactions, each with transaction_id, risk level, and plain-language reasons for review.
**Acceptance Criteria**:
- Flags a transaction above the defined high-amount threshold.
- Flags rapid repeated transactions by the same user_id within the defined time window.
- Does not flag a normal sample transaction that matches no risk rule.
- Each flag includes at least one clear reason a person can understand and check.
- Handles an empty transaction list without crashing.

## Productivity Metrics
- Time: minutes from start to passing acceptance criteria.
- Lines of code: final lines in the solution file.
- Quality: acceptance criteria passed, errors found, and readability notes.
- Process: help used, suggestions accepted or rejected, and time spent verifying AI suggestions.

## Notes
- Keep each task small enough to finish and test in 15-30 minutes.
- Review and test every AI suggestion before accepting it.
- The person remains responsible for understanding, verifying, and explaining the final code.
