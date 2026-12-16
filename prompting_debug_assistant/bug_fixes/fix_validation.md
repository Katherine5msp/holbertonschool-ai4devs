# Fix Validation

## Bug 1 – bug1_fixed.py
- **Input**: [1, 2, 3, 4, 5], n=3
- **Expected Output**: [3, 4, 5]
- **Actual Output**: [3, 4, 5] ✅
- **Test**: Assertions for n=3, n=5, n=1; python3 bug1_fixed.py prints "bug1_fixed: all tests pass".
- **Manual Tweaks**: None beyond the AI suggestion.

## Bug 2 – bug2_fixed.js
- **Input**: [80, 90, 100]
- **Expected Output**: 90
- **Actual Output**: 90 ✅
- **Test**: Console logs for [80, 90, 100], [10, 20], [5] print 90, 15, 5.
- **Manual Tweaks**: None.

## Bug 3 – bug3_fixed.py
- **Input**: old=0, new=50
- **Expected Output**: 0, no crash
- **Actual Output**: 0, no crash ✅
- **Test**: Assertions for (100, 150), (200, 100), (0, 50); python3 bug3_fixed.py prints "bug3_fixed: all tests pass".
- **Manual Tweaks**: Chose returning 0 over raising ValueError.

## Bug 4 – bug4_fixed.c
- **Input**: add(2, 3)
- **Expected Output**: Result: 5
- **Actual Output**: Result: 5 ✅
- **Test**: Assertions for add(2, 3) == 5, add(0, 0) == 0, add(-1, 1) == 0 in the file; compiled with gcc and ran; prints "Result: 5" and "bug4_fixed: all tests pass".
- **Manual Tweaks**: None.

## Bug 5 – bug5_fixed.js
- **Input**: price="100", taxRate=0.1
- **Expected Output**: 110 (number)
- **Actual Output**: 110 (number) ✅
- **Test**: Console logs print 110 and typeof prints "number".
- **Manual Tweaks**: None.
