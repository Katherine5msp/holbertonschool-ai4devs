# Fix Validation

Each fixed file contains explicit assertions or console logs. Every test case below documents input, expected output, and actual output.

## Bug 1 – bug1_fixed.py
- **Test Command**: python3 prompting_debug_assistant/bug_fixes/bug1_fixed.py
- **Command Output**: bug1_fixed: all tests pass

### Test Case 1
- **Input**: [1,2,3,4,5], n=3
- **Expected Output**: [3,4,5]
- **Actual Output**: [3,4,5] ✅

### Test Case 2
- **Input**: [1,2,3,4,5], n=5
- **Expected Output**: [1,2,3,4,5]
- **Actual Output**: [1,2,3,4,5] ✅

### Test Case 3
- **Input**: [1,2,3,4,5], n=1
- **Expected Output**: [5]
- **Actual Output**: [5] ✅

- **Fix Confirmation**: All assertions pass; the fix works.
- **Manual Tweaks**: None beyond the AI suggestion.

## Bug 2 – bug2_fixed.js
- **Test Command**: node prompting_debug_assistant/bug_fixes/bug2_fixed.js
- **Command Output**: 90, 15, 5, bug2_fixed: all tests pass

### Test Case 1
- **Input**: [80,90,100]
- **Expected Output**: 90
- **Actual Output**: 90 ✅

### Test Case 2
- **Input**: [10,20]
- **Expected Output**: 15
- **Actual Output**: 15 ✅

### Test Case 3
- **Input**: [5]
- **Expected Output**: 5
- **Actual Output**: 5 ✅

- **Fix Confirmation**: All console.assert tests pass; the fix works.
- **Manual Tweaks**: None beyond the AI suggestion.

## Bug 3 – bug3_fixed.py
- **Test Command**: python3 prompting_debug_assistant/bug_fixes/bug3_fixed.py
- **Command Output**: bug3_fixed: all tests pass

### Test Case 1
- **Input**: old=100, new=150
- **Expected Output**: 50.0
- **Actual Output**: 50.0 ✅

### Test Case 2
- **Input**: old=200, new=100
- **Expected Output**: -50.0
- **Actual Output**: -50.0 ✅

### Test Case 3
- **Input**: old=0, new=50
- **Expected Output**: 0, no crash
- **Actual Output**: 0, no crash ✅

- **Fix Confirmation**: All assertions pass; the fix works.
- **Manual Tweaks**: Chose returning 0 over raising ValueError.

## Bug 4 – bug4_fixed.c
- **Test Command**: gcc prompting_debug_assistant/bug_fixes/bug4_fixed.c -o /tmp/bug4_fixed, then /tmp/bug4_fixed
- **Command Output**: Result: 5, bug4_fixed: all tests pass

### Test Case 1
- **Input**: add(2, 3)
- **Expected Output**: 5
- **Actual Output**: 5 ✅

### Test Case 2
- **Input**: add(0, 0)
- **Expected Output**: 0
- **Actual Output**: 0 ✅

### Test Case 3
- **Input**: add(-1, 1)
- **Expected Output**: 0
- **Actual Output**: 0 ✅

- **Fix Confirmation**: All assert tests pass; the fix works.
- **Manual Tweaks**: None beyond the AI suggestion.

## Bug 5 – bug5_fixed.js
- **Test Command**: node prompting_debug_assistant/bug_fixes/bug5_fixed.js
- **Command Output**: 110, number, bug5_fixed: all tests pass

### Test Case 1
- **Input**: price="100", taxRate=0.1
- **Expected Output**: 110 (number)
- **Actual Output**: 110 (number) ✅

### Test Case 2
- **Input**: price=200, taxRate=0.1
- **Expected Output**: 220 (number)
- **Actual Output**: 220 (number) ✅

### Test Case 3
- **Input**: price="50", taxRate=0.2
- **Expected Output**: 60 (number)
- **Actual Output**: 60 (number) ✅

- **Fix Confirmation**: All console.assert tests pass; the fix works.
- **Manual Tweaks**: None beyond the AI suggestion.
