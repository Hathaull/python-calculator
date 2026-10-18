# Python Calculator — v0.2 Requirements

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
- Automated tests shall be organized in a dedicated `tests/` directory.
- The full test suite shall be executable using pytest.
- Existing tests shall be retained to detect regressions after future code changes.

**Acceptance Criteria:**
- Running `python -m pytest -v -s 2> "$env:TEMP\calculator_test_warnings.log"` executes the automated test suite.
- Pytest reports passed and failed tests.
- All tests pass before v0.2 is considered complete.
- Pytest is documented in `requirements.txt`.
- The tests can be rerun after code changes to identify regressions.