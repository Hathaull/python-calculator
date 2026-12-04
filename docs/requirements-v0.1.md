# Python Calculator — v0.1 Requirements

## Functional Overview

Version 0.1 introduces a desktop calculator supporting basic arithmetic, graphical input, error handling, and Clear/Backspace functionality.

The requirements are verified through manual testing.

## Functional Requirements

### FR-01: Basic Arithmetic
- The calculator shall support addition.
- The calculator shall support subtraction.
- The calculator shall support multiplication.
- The calculator shall support division.

**Acceptance Criteria:**
- Entering `3 + 2 =` displays `5`.
- Entering `3 - 2 =` displays `1`.
- Entering `3 × 2 =` displays `6`.
- Entering `3 ÷ 2 =` displays `1.5`.

### FR-02: Graphical User Interface (GUI)
- The calculator shall provide a desktop graphical interface.
- The interface shall display buttons for digits (0–9) and basic arithmetic operations.
- The interface shall provide a display area for user input and calculation results.
- The interface shall include Clear, Backspace, and Equals buttons.

**Acceptance Criteria:**
- Launching the application opens a calculator window.
- Users can enter numbers and operations by clicking buttons.
- The display updates to reflect user input.
- Completed calculations display their results.
- All calculator buttons are clickable and perform their intended actions.

### FR-03: Error Handling
- The calculator shall handle division by zero without crashing.
- The calculator shall display an appropriate error message when an invalid operation occurs.
- The application remains usable after the error.

**Acceptance Criteria:**
- Entering `10 ÷ 0 =` displays an error message.
- The user can perform another calculation after the error.

### FR-04: Clear and Backspace
- The calculator shall allow users to clear the current calculation.
- The calculator shall allow users to delete the last entered digit or operator.

**Acceptance Criteria:**
- Entering `123` and pressing Backspace displays `12`.
- Pressing Backspace repeatedly removes one digit at a time.
- Pressing Backspace when the input is empty does not crash the application.
- Pressing Clear resets the calculator to its initial state.
- After pressing Clear, the user can begin a new calculation.

---

## Release Condition

All functional requirements (FR-01 through FR-04) must pass manual verification before v0.1 is considered complete.

**Status:** Completed

**Release tag:** `v0.1.0`