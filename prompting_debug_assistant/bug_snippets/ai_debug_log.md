# AI Debug Log

## Bug 1 - bug1.py
**AI Diagnosis**: The loop uses range(start, len(items) - 1), so it stops one index before the end and never appends the last item. Off-by-one error.
**Suggested Fix**: Change the range end to len(items): range(start, len(items)).
**Alternative Fixes Tested**: Slicing with items[len(items) - n:] also works and is simpler.
**Result**: Fix works as expected; last_n([1,2,3,4,5], 3) returns [3, 4, 5].

## Bug 2 - bug2.js
**AI Diagnosis**: The average divides the total by numbers.length - 1 instead of numbers.length, inflating every result. Logical error.
**Suggested Fix**: Divide by numbers.length.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected; average([80, 90, 100]) returns 90.

## Bug 3 - bug3.py
**AI Diagnosis**: percent_change divides by old with no guard, so old == 0 raises ZeroDivisionError. Runtime exception.
**Suggested Fix**: Return 0 or raise a clear ValueError when old == 0 before dividing.
**Alternative Fixes Tested**: try/except around the division also works but hides the invalid input.
**Result**: Fix works as expected; percent_change(0, 50) no longer crashes.

## Bug 4 - bug4.c
**AI Diagnosis**: Missing semicolon after int result = add(2, 3), so the compiler reads the next line as part of the statement. Syntax error.
**Suggested Fix**: Add the semicolon: int result = add(2, 3);
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected; program compiles and prints Result: 5.

## Bug 5 - bug5.js
**AI Diagnosis**: itemPrice is the string "100". Multiplication coerces it to a number, but price + tax concatenates, returning the string "10010". Misuse of data types.
**Suggested Fix**: Convert with Number(price) before adding, or pass a numeric price.
**Alternative Fixes Tested**: parseFloat(price) also works.
**Result**: Fix works as expected; totalWithTax("100", 0.1) returns the number 110.
