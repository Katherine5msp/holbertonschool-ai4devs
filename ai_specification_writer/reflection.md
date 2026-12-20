# Reflection on AI-Assisted Specification Writing

## What Worked Well

AI helped most with speed and structure. Starting from a short product idea, it produced a consistent set of documents: a product description, twelve user stories with acceptance criteria and priorities, a technical specification with components, data models, and API endpoints, and an architecture diagram. The format stayed uniform across files, which made the documents easy to review side by side. It also helped with coverage: when generating user stories, it remembered roles that are easy to forget, such as the employer who wants aggregated sustainability reporting, and features like reminders and detour limits that a first draft by hand might have missed. Breaking the work into one verified step at a time, with expected results confirmed before moving on, kept the process controlled instead of generating everything at once.

## Challenges and Limitations

The main limitation was that the AI produced plausible text without checking whether it was true or complete. The eco-impact feature, for example, was first described as if emissions savings were measured exactly, when in reality they can only be estimated from shared distance. Acceptance criteria described success paths but ignored failure: what happens when a booking is made offline, when a driver cancels late, or when an API request is invalid. Terminology also drifted between documents, with status fields used in data models but never defined. None of these problems were visible from reading one file alone; they only appeared when comparing the documents against each other and against real use. AI follows instructions well, but facts and answers need verification.

## Human Judgment

Human intervention was required at every decision point. A person had to choose the product idea, approve the list of user stories, and decide priorities, because the AI cannot know what matters most for the product. A person also had to read the task instructions exactly as written, verify each file landed correctly, and control commits and pushes, since a push only sends committed work and an automated checker only sees what is on GitHub. In the review task, identifying missing edge cases, inconsistent naming, and ambiguous requirements was human work: the AI could draft the changelog, but deciding which changes were real improvements required judgment about how the product would actually behave.

## Future Improvements

In future specification writing, I would ask the AI for edge cases and failure behavior in the same prompt as the happy path, instead of adding them afterward. I would keep a shared glossary from the start so terms like ride, booking, and status mean the same thing in every document. I would also verify each generated claim against the source material before committing, and keep the one-step-at-a-time flow: draft, review, approve, write, verify. Used that way, AI is a fast drafting partner, while accuracy, priorities, and final decisions remain human responsibilities.

## Prompt Types and Structure

Some prompt types were easier than others. Structured generation prompts were the easiest: asking for user stories in a fixed format with role, goal, benefit, acceptance criteria, and priority produced consistent output. Templates with placeholders such as [LANGUAGE], [CODE BLOCK], and [CONSTRAINTS] were reliable because the placeholder showed exactly what input was expected. Harder prompt types were open-ended ones, like a product vision or a reflection, where the AI filled gaps with plausible but unverified claims. Review prompts were hardest: finding missing edge cases only worked when I named the categories to check.

Key prompt elements changed output quality. Role, such as Senior Developer, QA Engineer, or Technical Writer, set perspective and vocabulary. Tone, such as explaining plainly one idea at a time, made output usable instead of dense. Placeholders made templates reusable. Structure had the strongest influence on AI output: prompts with headings, bullet lists, and acceptance criteria produced structured, verifiable output, while loose paragraph prompts drifted, mixed terminology, and omitted failure cases. A success example was the user-story template producing twelve consistent stories; a failure example was eco-impact described as measured instead of estimated. Structure in the prompt becomes structure in the output, and verification remains the human job.
