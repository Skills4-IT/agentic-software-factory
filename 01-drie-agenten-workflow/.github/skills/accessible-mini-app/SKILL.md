---
name: accessible-mini-app
description: Build and verify small, responsive web interfaces with accessible controls and clear interaction states. Use when implementing or refining this lab's mini-app UI.
---

# Accessible mini-app

Use the existing project stack and keep the interface as small as the specification allows.

## Implementation checklist

- Use semantic HTML and native controls where possible.
- Give each input a visible, programmatically associated label; use buttons with clear action names.
- Ensure all actions work with a keyboard and retain a visible focus indicator.
- Communicate empty, completed, and error states in text, not color alone.
- Keep the layout usable on narrow screens without horizontal scrolling.
- Preserve required user data across reloads using the simplest storage mechanism appropriate to the specification.
- Handle empty or invalid input explicitly; avoid adding dependencies for routine behavior.

## Verification

- Exercise the primary flow using the interface: add, complete/reopen, delete, and reload.
- Check keyboard access and narrow viewport behavior when the available tools allow it.
- Run the smallest relevant existing tests or checks and report what was actually run.
- Do not claim a manual or automated check passed unless it was performed.
