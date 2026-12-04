# CalcForge v0.6 — Calculation History

## Overview

Add local calculation history to the web and desktop calculators, allowing users to view, reuse, and clear previous calculations.

## Functional Requirements

- FR15: Save successful calculations with their expressions and results.
- FR16: Store history locally using localStorage (web) and SQLite (desktop).
- FR17: Display history in a scrollable panel.
- FR18: Allow users to reuse previous results.
- FR19: Allow users to clear their history.
- FR20: Allow users to switch between calculator modes and the history panel.

## Acceptance Criteria

- [x] Successful calculations are saved automatically.
- [x] Invalid calculations are not saved.
- [x] History persists after restarting the application.
- [x] History panel opens and closes correctly.
- [x] Previous results can be reused.
- [x] History can be cleared.
- [x] Users can return to scientific mode after closing history.
- [x] Web and desktop history work independently.

## Release Condition

v0.6 is complete when all acceptance criteria pass on both web and desktop.

**Status: Completed**

**Release tag:** `v0.6.0`