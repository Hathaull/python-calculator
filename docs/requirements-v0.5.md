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
- [ ] `2 + 3 ^ 2` returns `11`.
- [ ] `2 ^ 3 ^ 2` returns `512`.
- [ ] `(2 + 3) ^ 2` returns `25`.
- [ ] `2 × sqrt(16)` returns `8`.
- [ ] `sqrt(9 + 16)` returns `5`.
- [ ] `sin(30 + 60)` returns approximately `1`.
- [ ] `sin(π / 2)` returns approximately `0.0274` because trigonometric inputs use degrees.
- [ ] `ln(e)` returns approximately `1`.
- [ ] `2 + 3 × 4` returns `14`.
- [ ] `sqrt((3 + 2) ^ 2)` returns `5`.

### FR-13: Result Formatting

- Remove unnecessary decimal places.
- Reduce floating-point display errors.
- Support scientific notation for very large or small results.

**Acceptance Criteria**
- [ ] `5 + 3` displays `8` instead of `8.0`.
- [ ] `cos(90)` displays `0` instead of a small floating-point approximation.
- [ ] `tan(45)` displays `1` instead of `0.9999999999999999`.
- [ ] `2 ^ 20` displays `1048576`.
- [ ] Very large or small results use scientific notation when appropriate.
- [ ] Formatting does not reduce the internal precision used for subsequent calculations.

### FR-14: Interface and API Integration

- Add scientific functions to the desktop and web calculators.
- Support scientific expressions through the existing FastAPI endpoint.
- Display results and errors clearly.

**Acceptance Criteria**
- [ ] Scientific function buttons are available in both interfaces.
- [ ] Selecting `sqrt` allows the user to enter an expression such as `sqrt(25)`.
- [ ] Submitting `2 ^ 3` through FastAPI returns a result of `8`.
- [ ] Both interfaces correctly display scientific calculation results.
- [ ] `sqrt(-9)` produces an appropriate error.
- [ ] `log(0)` produces an appropriate error.
- [ ] `tan(90)` produces an appropriate error.
- [ ] Existing arithmetic functionality continues working in both interfaces.

## Testing

- Test scientific operations, constants, and nested expressions.
- Test precedence, associativity, and invalid mathematical inputs.
- Test result formatting.
- Ensure existing tests continue passing.
- Verify desktop and web calculator functionality.

## Release Condition

All functional requirements (FR-11 through FR-14) must pass verification, existing and new Python tests must pass, and both desktop and web calculators must operate correctly before v0.5 is considered complete.