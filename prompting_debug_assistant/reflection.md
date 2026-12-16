# Reflection on AI-Assisted Debugging

## Introduction
In this project I worked with an AI assistant to debug five planted bugs across three languages. They were a Python off-by-one error, a JavaScript logical error in an average calculation, a Python ZeroDivisionError, a C program with a missing semicolon, and a JavaScript type misuse involving strings. For each bug I described the intended behavior, asked for a diagnosis and a fix, applied the suggestion, and then tested the result myself. This process showed me where AI assistance is genuinely powerful and where it still needs careful human supervision.

## AI Strengths
The easiest bugs for the AI were the syntax and runtime errors with clear messages. The missing semicolon in C and the ZeroDivisionError traceback in Python pointed almost directly at the problem, and the AI explained both quickly and accurately. It was also good at suggesting standard fixes, such as guarding against division by zero, correcting a slice boundary, and converting strings to numbers before adding them. Its explanations helped me understand why each bug happened, not only how to patch it. When I stated the intended behavior clearly, my trust in its diagnosis was high.

## AI Weaknesses
The hardest bugs were the silent logical and type errors. The average function divided by length-1 instead of the full length, and the string addition returned "10010" instead of a numeric total. Both programs ran without crashing and looked plausible at a glance, so neither produced an error message to guide the AI or me. In cases like these, a confident explanation can still be wrong if the expected behavior is vague. That is why I verified every fix with tests and assertions before trusting it, even when the suggested change sounded convincing.

## Human Role
Human intuition was required throughout the process. I had to state what each function was supposed to do, because the AI cannot know my intent from buggy code alone. I also had to choose the guard behavior for percent_change(0,50), decide which edge cases mattered, and judge whether each output was actually correct rather than merely reasonable. Writing tests forced me to define correct behavior in advance. The AI could propose fixes, but only I could decide whether those fixes matched the goal of the program.

## Conclusion
Overall, AI assistance made debugging faster and more instructive. It sped up diagnosis, suggested clear fixes, and explained root causes in a way that helped me learn. However, it did not replace human judgment. The human still owns the intent, the tests, and the final decision about whether a fix is correct. Used with clear prompts and careful verification, an AI assistant is a strong debugging partner, but the responsibility for the final code remains mine.
