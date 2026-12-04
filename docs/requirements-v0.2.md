# Python Calculator — v0.2 Requirements

## Testing Overview

Version 0.2 introduces automated testing for the functionality implemented in v0.1 using `pytest`.

Tests are organized in the `tests/` directory:

```text
tests/
├── test_evaluator.py    # Arithmetic tests
├── test_parser.py       # Parsing, validation, and exceptions
└── test_gui.py          # GUI functionality tests
```

## Testing Requirements

### TR-01: Automated Arithmetic Testing

- The project shall use pytest to test the arithmetic functions in `evaluator.py`.
- Tests shall cover addition, subtraction, multiplication, and division.
- Tests shall include representative positive, negative, and zero operands.

**Acceptance Criteria:**
- `3 + 2 = 5`
- `3 - 2 = 1`
- `3 × 2 = 6`
- `3 ÷ 2 = 1.5`
- All arithmetic tests pass.

### TR-02: Parser and Validation Testing

- The project shall use pytest to test the functions in `parser.py`.
- Tests shall verify the evaluation of supported single-operation expressions.
- Tests shall verify valid and invalid expression handling.

**Acceptance Criteria:**
- `parse("3 + 2")` returns `5`.
- `parse("3 ÷ 2")` returns `1.5`.
- `isValid()` is tested against the current validation rules.
- All parser and validation tests pass.

### TR-03: Exception and Edge Case Testing

- The project shall verify exception handling for invalid calculations.
- Tests shall cover division by zero and malformed numeric input.
- Tests shall include representative edge cases without introducing new calculator features.

**Acceptance Criteria:**
- Division by zero raises `ZeroDivisionError`.
- Malformed numeric input such as `"3.2.5 + 2"` raises `ValueError`.
- Zero and negative operands are covered by the test suite.
- All exception tests pass.

### TR-04: Automated GUI Functionality Testing

- The project shall use pytest to test functionality in `gui.py`.
- Tests shall verify digit input, calculations, operator replacement, Clear, and Delete.
- Tests shall verify error messages and preservation of invalid expressions.
- GUI tests shall use a fixture to create and destroy a fresh `CalculatorGUI` instance for each test.

**Acceptance Criteria:**

**Input Handling**
- Entering `5` replaces the initial `0`.
- Entering `1`, `2`, `3` displays `123`.
- Entering `3 ÷ 0`, then `5`, displays `3 ÷ 5`.
- Replacing `+` with `x` in `3 + ` displays `3 x `.

**Calculations**
- Entering `7 + 5` and calculating displays `12`.
- Entering `6 x -4` and calculating displays `-24`.

**Clear and Delete**
- Clearing `5` resets the display to `0`.
- Deleting the operator from `5 x ` leaves `5`.
- Deleting the last digit from `12` leaves `1`.
- Deleting the only digit from `5` resets the display to `0`.

**Error Handling**
- Calculating `3 ÷ 0` displays `Cannot divide by zero` and preserves the expression.
- Calculating `3 + + 2` displays `Invalid expression` and preserves the expression.
- Clearing after an error resets the display to `0` and hides the error label.
- All GUI tests pass.

### TR-05: Test Suite and Regression Testing

- The project shall maintain reusable automated tests to detect regressions after code changes.
- The complete test suite shall be executable from the project root.

**Acceptance Criteria:**
- Pytest reports individual test results.
- Existing tests can be rerun after code changes.
- All automated tests pass.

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

All testing requirements (TR-01 through TR-05) must pass automated verification before v0.2 is considered complete.

**Status:** Completed

**Release tag:** `v0.2.0`