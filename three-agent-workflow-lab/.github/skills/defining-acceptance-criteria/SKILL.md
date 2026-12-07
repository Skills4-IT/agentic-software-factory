---
name: defining-acceptance-criteria
description: Turn a small product brief into scoped, observable requirements and acceptance criteria. Use when clarifying or writing LAB_SPEC.md.
---

# Defining acceptance criteria

Use this skill to make a small product request clear enough to build and verify without prescribing unnecessary implementation details.

## Procedure

1. State the user's problem and intended outcome in one sentence.
2. Separate required behavior from explicit non-goals. Keep the scope suitable for a mini-app.
3. Write each acceptance criterion so a person can decide whether it passes by using the app or running a relevant check.
4. Cover the primary user flow and important edge cases, such as empty input, empty state, repeated actions, and persistence when required.
5. State accessibility and responsive expectations as observable behavior.
6. Identify existing project validation commands when they can be found; do not invent commands.

## Quality check

- Each criterion describes an outcome, not a particular code structure or library.
- Criteria are specific, independently understandable, and avoid vague terms such as "works well."
- Requirements do not add accounts, services, dependencies, or features that the brief does not need.
- Any unresolved product decision is surfaced instead of silently guessed.
