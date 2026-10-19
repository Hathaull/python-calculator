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

Test addition, subtraction, multiplication, and division in `evaluator.py`, including representative positive, negative, zero, and decimal operands.

**Acceptance Criteria:**
- `3 + 2 = 5`
- `3 - 2 = 1`
- `3 × 2 = 6`
- `3 ÷ 2 = 1.5`
- All arithmetic tests pass.

### TR-02: Parser and Validation Testing

Test `parser.py` using supported single-operation expressions and valid/invalid inputs.

**Acceptance Criteria:**
- `parse("3 + 2")` returns `5`.
- `parse("3 ÷ 2")` returns `1.5`.
- `isValid()` is tested against the current validation rules.
- Malformed numeric input such as `"3.2.5 + 2"` raises `ValueError`.

### TR-03: Exception and Edge Case Testing

Verify exception handling and representative edge cases without introducing new calculator features.

**Acceptance Criteria:**
- Division by zero raises `ZeroDivisionError`.
- Malformed numeric input raises `ValueError`.
- Zero, negative, and decimal operands are covered by the test suite.

### TR-04: Test Suite and Regression Testing

Maintain reusable automated tests to detect regressions after code changes.

**Acceptance Criteria:**
- `pytest` is included in `requirements.txt`.
- Tests can be rerun from the project root.
- GUI tests use a fixture that creates and destroys a fresh `CalculatorGUI` instance for each test.
- The entire test suite passes before the v0.2 release.

### TR-05: Automated GUI Functionality Testing

Test input handling, calculations, Clear/Delete, and error behavior through `CalculatorGUI` methods. Visual styling and layout are verified manually.

**Acceptance Criteria:**

**Input Handling**
- Initial `0` is replaced by `5`.
- Entering `1`, `2`, `3` displays `123`.
- Entering `3 ÷ 0`, then `5`, displays `3 ÷ 5`.
- Replacing `+` with `x` in `3 + ` displays `3 x `.

**Calculations**
- `7 + 5` displays `12`.
- `6 x -4` displays `-24`.

**Clear and Delete**
- Clearing `5` resets the display to `0`.
- Deleting the operator from `5 x ` leaves `5`.
- Deleting the last digit from `12` leaves `1`.
- Deleting the only digit from `5` resets the display to `0`.

**Error Handling**
- `3 ÷ 0` displays `Cannot divide by zero` and preserves the expression.
- `3 + + 2` displays `Invalid expression` and preserves the expression.
- Clearing after an error resets the display to `0` and hides the error label.

---

## Running the Tests

From the project root, with the virtual environment activated and `src/` available on Python's import path, run in PowerShell:

```powershell
python -m pytest -v -s 2> "$env:TEMP\calculator_test_warnings.log"
```

- `-v`: Displays detailed test results.
- `-s`: Disables output capture.
- `2>`: Redirects standard error to the specified log file.

**Release condition:** All automated tests pass before v0.2 is finalized.