# Python Calculator — v0.5 Requirements

## Goal

Extend the calculator with scientific operations, mathematical constants, and cleaner result formatting.

## Functional Requirements

### FR-11: Scientific Operations

- Implement exponentiation, square roots, trigonometry (`sin`, `cos`, `tan`), and logarithms (`ln`, `log`) in the evaluator.
- Trigonometric functions use degrees.

**Acceptance Criteria**
- [x] Scientific evaluator functions are implemented and tested.
- [x] `power(2, 3)` returns `8`.
- [x] `sqrt(25)` returns `5`.
- [x] `sin(90)` returns approximately `1`.
- [x] `cos(0)` returns approximately `1`.
- [x] `tan(45)` returns approximately `1`.
- [x] `ln(1)` returns `0`.
- [x] `log(100)` returns `2`.

### FR-12: Parser Integration

- Integrate scientific operations into the existing expression parser.
- Apply correct operator precedence and right-associative exponentiation.
- Support mathematical constants `π` and `e`.
- Support scientific functions containing arithmetic expressions and nested parentheses.
- Preserve existing BEDMAS and parentheses functionality.

**Acceptance Criteria**
- [x] `2 + 3 ^ 2` returns `11`.
- [x] `2 ^ 3 ^ 2` returns `512`.
- [x] `(2 + 3) ^ 2` returns `25`.
- [x] `2 × sqrt(16)` returns `8`.
- [x] `sqrt(9 + 16)` returns `5`.
- [x] `sin(30 + 60)` returns approximately `1`.
- [x] `sin(π / 2)` returns approximately `0.0274` because trigonometric inputs use degrees.
- [x] `ln(e)` returns approximately `1`.
- [x] `π × e` returns approximately `8.53973422`.
- [x] `π` is recognized and converted to `math.pi`.
- [x] `e` is recognized and converted to `math.e`.
- [x] Mathematical constants work inside nested expressions.
- [x] `2 + 3 × 4` returns `14`.
- [x] `sqrt((3 + 2) ^ 2)` returns `5`.

### FR-13: Result Formatting

- Remove unnecessary decimal places.
- Reduce floating-point display errors.
- Support scientific notation for very large or small results.

**Acceptance Criteria**
- [x] `5 + 3` displays `8` instead of `8.0`.
- [x] `cos(90)` displays `0` instead of a small floating-point approximation.
- [x] `tan(45)` displays `1` instead of `0.9999999999999999`.
- [x] `2 ^ 20` displays `1048576`.
- [x] Very large or small results use scientific notation when appropriate.
- [x] Formatting does not reduce the internal precision used for subsequent calculations.

### FR-14: Interface and API Integration

- Add scientific functions and mathematical constants to the desktop and web calculators.
- Support scientific expressions through the existing FastAPI endpoint.
- Display results and errors clearly.

**Acceptance Criteria**
- [x] Scientific function buttons are available in both interfaces.
- [x] `π` and `e` input buttons are available in the desktop calculator.
- [x] `π` and `e` input buttons are available in the web calculator.
- [x] Selecting `sqrt` allows the user to enter an expression such as `sqrt(25)`.
- [x] Submitting `2 ^ 3` through FastAPI returns a result of `8`.
- [x] Both interfaces correctly display scientific calculation results.
- [x] `sqrt(-9)` produces an appropriate error.
- [x] `log(0)` produces an appropriate error.
- [x] `tan(90)` produces an appropriate error.
- [x] Existing arithmetic functionality continues working in both interfaces.

## Testing

- [x] Test scientific operations, constants, and nested expressions.
- [x] Test precedence, associativity, and invalid mathematical inputs.
- [x] Test result formatting.
- [x] Ensure existing tests continue passing.
- [x] Verify desktop and web calculator functionality.

## Release Condition

All functional requirements (FR-11 through FR-14) must pass verification, existing and new Python tests must pass, and both desktop and web calculators must operate correctly before v0.5 is considered complete.

**Status:** Completed

**Release tag:** `v0.5.0`