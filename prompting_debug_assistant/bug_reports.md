# Bug Reports

## Bug Report - bug1.py
- **Summary**: Off-by-one error in a Python function that returns the last n items of a list; it returned one too many elements.
- **Root Cause**: The slice used len(items) - n - 1 as the start index instead of len(items) - n, shifting the window one position too early.
- **Resolution**: Applied the AI suggestion to correct the slice start index in bug_fixes/bug1_fixed.py and validated it returned [3, 4, 5] for input [1, 2, 3, 4, 5] with n=3; no manual edit beyond the AI suggestion was needed.
- **Lesson Learned**: Test boundary cases and count expected elements explicitly when slicing, since off-by-one errors are easy to miss by reading alone.

## Bug Report - bug2.js
- **Summary**: Logical error in a JavaScript average calculation that produced an incorrect result.
- **Root Cause**: The sum was divided by the wrong value instead of the number of elements, so the average did not reflect the actual count.
- **Resolution**: Applied the AI suggestion to divide by the array length in bug_fixes/bug2_fixed.js and validated input [80, 90, 100] produced 90; no manual edit beyond the AI suggestion was needed.
- **Lesson Learned**: Verify formulas with a small example whose answer is known by hand before trusting the code.

## Bug Report - bug3.py
- **Summary**: Python function raised ZeroDivisionError when computing a value with a zero denominator.
- **Root Cause**: The code divided by a variable without first checking whether it was zero.
- **Resolution**: Applied the AI suggestion to guard against a zero denominator in bug_fixes/bug3_fixed.py and validated the zero case was handled without crashing; no manual edit beyond the AI suggestion was needed.
- **Lesson Learned**: Always validate denominators and other edge-case inputs before performing division.

## Bug Report - bug4.c
- **Summary**: C program failed to compile because of a missing semicolon.
- **Root Cause**: A statement was not terminated with a semicolon, so the compiler reported a syntax error on the following line.
- **Resolution**: Applied the AI suggestion to add the missing semicolon in bug_fixes/bug4_fixed.c and validated the program compiled and ran; no manual edit beyond the AI suggestion was needed.
- **Lesson Learned**: Read compiler errors from the first reported line and check the preceding statement for missing terminators.

## Bug Report - bug5.js
- **Summary**: Type misuse in JavaScript caused string values to be combined instead of added numerically.
- **Root Cause**: Numeric input was treated as a string, so the + operator performed string concatenation rather than arithmetic addition.
- **Resolution**: Applied the AI suggestion to convert the values to numbers before adding in bug_fixes/bug5_fixed.js and validated numeric addition produced the expected total; no manual edit beyond the AI suggestion was needed.
- **Lesson Learned**: Check and convert input types explicitly in JavaScript, especially values coming from strings, before doing arithmetic.
