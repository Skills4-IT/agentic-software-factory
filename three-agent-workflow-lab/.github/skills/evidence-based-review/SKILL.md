---
name: evidence-based-review
description: Review a small implementation against explicit requirements and report concise, actionable findings backed by evidence. Use when independently reviewing LAB_SPEC.md or writing LAB_REVIEW.md.
---

# Evidence-based review

Review the implementation, not just its summary. Keep findings within the requested scope and project conventions.

## Procedure

1. Map every acceptance criterion to the relevant implementation and test evidence.
2. Run relevant existing checks when practical. Clearly distinguish commands that ran from behavior inferred by inspection.
3. Inspect the main user flow and relevant edge cases, including accessibility, responsive behavior, and persistence when required.
4. Report a finding only when there is a concrete user impact or a criterion is unmet. Include severity, file and line when available, impact, and a specific correction.
5. List checks and their actual outcomes, and identify any criteria that could not be verified.

## Verdict

- Use `CHANGES REQUESTED` when an acceptance criterion is unmet, a material defect is found, or a required behavior cannot be confirmed.
- Use `APPROVED` only when all criteria have adequate evidence and no blocking finding remains.
- Do not turn personal style preferences into defects, and do not modify the implementation during review.
