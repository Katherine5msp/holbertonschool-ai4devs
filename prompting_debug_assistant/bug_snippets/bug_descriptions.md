# Bug Descriptions

## Bug 1 - bug1.py
**Intended Behavior**: Return the last n items of a list.
**Issue Type**: Off-by-one error.
**Notes**: The loop stops one index early, so the last item is always missing. Fails when n == len(items).

## Bug 2 - bug2.js
**Intended Behavior**: Return the average of an array of numbers.
**Issue Type**: Logical error.
**Notes**: Divides by length - 1 instead of length, inflating the average and returning Infinity for a single element.

## Bug 3 - bug3.py
**Intended Behavior**: Return the percentage change from old to new.
**Issue Type**: Runtime exception.
**Notes**: Crashes with ZeroDivisionError when old is 0; no guard for that case.

## Bug 4 - bug4.c
**Intended Behavior**: Add two integers and print the result.
**Issue Type**: Syntax error.
**Notes**: Missing semicolon after the add call, so the program does not compile.

## Bug 5 - bug5.js
**Intended Behavior**: Return the total price including tax as a number.
**Issue Type**: Misuse of data types.
**Notes**: Price is the string "100", so price + tax concatenates instead of adding, returning "10010".
