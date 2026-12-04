# Python Calculator — v0.3 Requirements

## Functional Overview

Version 0.3 extends the existing parser to support chained arithmetic operations, operator precedence (BEDMAS), and nested parentheses.

New functionality shall be verified through automated tests using `pytest`.

## Functional Requirements

### FR-05: Chained Operations

- The calculator shall support multiple arithmetic operations in a single expression.
- Operations of equal precedence shall be evaluated from left to right.

**Acceptance Criteria:**
- Entering `3 + 3 + 2 =` displays `8`.
- Entering `10 - 3 - 2 =` displays `5`.
- Automated tests verify chained operations.

### FR-06: Operator Precedence (BEDMAS)

- The calculator shall evaluate multiplication and division before addition and subtraction.
- Operators with equal precedence shall be evaluated from left to right.

**Acceptance Criteria:**
- Entering `3 + 5 x 2 =` displays `13`.
- Entering `20 ÷ 5 x 2 =` displays `8`.
- Automated tests verify operator precedence.

### FR-07: Parentheses

- The calculator shall support expressions containing parentheses `()`.
- Expressions inside parentheses shall be evaluated before surrounding operations.
- The calculator shall support nested parentheses.
- Invalid or mismatched parentheses shall be handled without crashing.

**Acceptance Criteria:**
- Entering `(3 + 5) x 2 =` displays `16`.
- Entering `20 ÷ (2 + 3) =` displays `4`.
- Entering `3 x (5 + (2 x 4)) =` displays `39`.
- Entering `((3 + 2) x 4) - 5 =` displays `15`.
- Entering `(-5 + 3) =` displays `-2`.
- Invalid expressions such as `(3 + 2` display an error message.
- Entering `10 ÷ (5 - 5) =` displays the error message `Cannot divide by zero`.
- Automated tests verify parentheses, nested expressions, and related error handling.

---

## Running the Tests

From the project root, with the virtual environment activated and `src/` available on Python's import path, run in PowerShell:

```powershell
python -m pytest -v -s 2> "$env:TEMP\calculator_test_warnings.log"
```

- `-v`: Displays detailed test results.
- `-s`: Disables output capture.
- `2>`: Redirects standard error to the specified log file.

## Release Condition

All functional requirements (FR-05 through FR-07) must pass automated verification, and all existing tests must continue passing before v0.3 is considered complete.

**Status:** Completed

**Release tag:** `v0.3.0`