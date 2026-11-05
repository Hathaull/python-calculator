# CalcForge v0.6 — Calculation History

## Overview

Add local calculation history to the web and desktop calculators, allowing users to view, reuse, and clear previous calculations.

## Functional Requirements

- FR15: Save successful calculations with their expressions and results.
- FR16: Store history locally using IndexedDB (web) and SQLite (desktop).
- FR17: Display history in a scrollable panel.
- FR18: Allow users to reuse previous results.
- FR19: Allow users to clear their history.
- FR20: Preserve the selected calculator mode when opening and closing history.

## Acceptance Criteria

- [ ] Successful calculations are saved automatically.
- [ ] Invalid calculations are not saved.
- [ ] History persists after restarting the application.
- [ ] History panel opens and closes correctly.
- [ ] Previous results can be reused.
- [ ] History can be cleared.
- [ ] Scientific mode is restored after closing history.
- [ ] Web and desktop history work independently.

## Release Condition

v0.6 is complete when all acceptance criteria pass on both web and desktop.