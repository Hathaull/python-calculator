# Python Calculator — v0.2 Requirements

## Testing Overview

Version 0.2 introduces automated testing for the functionality implemented in v0.1.

Automated tests are organized in the `tests/` directory:

```text
tests/
├── test_evaluator.py    # Arithmetic function tests
├── test_parser.py       # Parser, validation, and exception tests
└── test_gui.py          # GUI functionality tests
```

The test suite uses `pytest` to verify expected results, handle edge cases, and detect regressions after future code changes.

## Testing Requirements

### TR-01: Automated Arithmetic Testing

- The project shall use pytest to test the arithmetic functions in `evaluator.py`.
- Automated tests shall cover addition, subtraction, multiplication, and division.
- Tests shall verify results involving positive numbers, negative numbers, zero, and decimals.

**Acceptance Criteria:**

- Addition: `3 + 2` returns `5`.
- Subtraction: `3 - 2` returns `1`.
- Multiplication: `3 × 2` returns `6`.
- Division: `3 ÷ 2` returns `1.5`.
- Representative negative, zero, and decimal operands are tested.
- All arithmetic tests pass.

### TR-02: Parser and Validation Testing

- The project shall use pytest to test the functions in `parser.py`.
- Tests shall verify correct evaluation of supported expressions containing two operands and one operator.
- Tests shall verify valid and invalid input behavior.

**Acceptance Criteria:**

- `parse("3 + 2")` returns `5`.
- `parse("3 ÷ 2")` returns `1.5`.
- `isValid()` is tested against its currently supported validation rules.
- Malformed numeric input such as `"3.2.5 + 2"` raises `ValueError`.
- All parser tests pass.

### TR-03: Exception and Edge Case Testing

- The project shall verify that the calculation engine raises appropriate exceptions for invalid operations.
- Tests shall cover division by zero and malformed numeric input.
- Tests shall include representative edge cases without introducing new calculator features.

**Acceptance Criteria:**

- Division by zero raises `ZeroDivisionError`.
- Invalid numeric values raise `ValueError`.
- Representative zero, decimal, and negative operands are tested.
- All exception tests pass.

### TR-04: Test Suite Execution and Regression Testing

- The full test suite shall be executable using pytest.
- Existing tests shall be retained to detect regressions after future code changes.
- GUI tests shall use a reusable fixture to create and destroy calculator instances.

**Acceptance Criteria:**

- Pytest reports passed and failed tests.
- All tests pass before v0.2 is considered complete.
- Pytest is documented in `requirements.txt`.
- Tests can be rerun after code changes to identify regressions.
- GUI test fixtures create a fresh `CalculatorGUI` instance per test and destroy it afterward.

### TR-05: Automated GUI Functionality Testing

- The project shall use pytest to test the functionality of `CalculatorGUI` in `gui.py`.
- Tests shall verify digit entry, arithmetic operations, operator replacement, deletion, and clearing.
- Tests shall verify that calculation errors display the correct messages without modifying the original expression.
- Tests shall verify that clearing the calculator removes any displayed error message.
- Tests shall focus on functionality rather than visual styling or layout.

**Acceptance Criteria:**

**Digit and Operator Input**

- Entering `5` into the initial display replaces `0` with `5`.
- Entering `1`, `2`, and `3` consecutively displays `123`.
- Entering `3 ÷ 0`, followed by `5`, updates the expression to `3 ÷ 5`.
- Replacing the `+` operator in `3 + ` with `×` displays `3 × `.

**Calculation**

- Entering `7 + 5` and calculating displays `12`.
- Entering `6 × -4` and calculating displays `-24`.

**Clear and Delete**

- Clearing a display containing `5` resets it to `0`.
- Deleting the operator from `5 × ` leaves `5`.
- Deleting the last digit from `12` leaves `1`.
- Deleting the only digit from `5` resets the display to `0`.

**Error Handling**

- Calculating `3 ÷ 0` displays `Cannot divide by zero` while preserving `3 ÷ 0`.
- Calculating the invalid expression `3 + + 2` displays `Invalid expression` while preserving the original expression.
- Clearing the calculator after a division-by-zero error resets the display to `0` and removes the error label from the grid layout.
- All GUI functionality tests pass.

---

## Running the Automated Tests

From the project root, activate the virtual environment and ensure the `src/` directory is available for Python imports.

Run the complete test suite in PowerShell:

```powershell
python -m pytest -v -s 2> "$env:TEMP\calculator_test_warnings.log"
```

**Command Explanation:**

- `python -m pytest` — Runs the pytest testing framework.
- `-v` — Displays detailed test names and results.
- `-s` — Disables pytest output capture.
- `2>` — Redirects standard error output to a log file.
- `$env:TEMP\calculator_test_warnings.log` — Stores diagnostic output in the Windows temporary directory.

**Completion Criteria:** All automated tests must pass before the v0.2 release is finalized.