import pytest
from calculator.parser import parse, isValid

#Test functions for parser 
def test_parse_addition():
    assert parse("3 + 2") == 5.0

def test_parse_subtraction():
    assert parse("3 - 2") == 1.0

def test_parse_multiplication():
    assert parse("3 x 2") == 6.0

def test_parse_division():
    assert parse("3 ÷ 2") == 1.5

def test_negative():
    assert parse("3 x -2") == -6.0

def test_division_by_zero():
    with pytest.raises(ZeroDivisionError):
        parse("10 ÷ 0")

def test_invalid_decimal():
    with pytest.raises(ValueError):
        parse("3.2.5 + 2")

#Test functions for isValid
def test_isValid_valid_expression():
    assert isValid("3 x 6")

def test_isValid_invalid_expression():
    assert not isValid("3 + ")

# 1. Chained operations
@pytest.mark.parametrize("expression, expected", [
    ("3 + 3 + 2", 8),
    ("10 - 3 - 2", 5),
])
def test_chained_operations(expression, expected):
    assert parse(expression) == expected


# 2. BEDMAS precedence
@pytest.mark.parametrize("expression, expected", [
    ("3 + 5 x 2", 13),
    ("20 ÷ 5 x 2", 8),
])
def test_bedmas(expression, expected):
    assert parse(expression) == expected


# 3. Simple parentheses
@pytest.mark.parametrize("expression, expected", [
    ("( 3 + 5 ) x 2", 16),
    ("20 ÷ ( 2 + 3 )", 4),
])
def test_simple_parentheses(expression, expected):
    assert parse(expression) == expected


# 4. Nested parentheses
@pytest.mark.parametrize("expression, expected", [
    ("3 x ( 5 + ( 2 x 4 ) )", 39),
    ("( ( 3 + 2 ) x 4 ) - 5", 15),
])
def test_nested_parentheses(expression, expected):
    assert parse(expression) == expected


# 5. Negative numbers and decimals
@pytest.mark.parametrize("expression, expected", [
    ("( -5 + 3 )", -2),
    ("1.5 + 2.5 x 2", 6.5),
])
def test_negative_and_decimal(expression, expected):
    assert parse(expression) == expected


# 6. Expression validation
@pytest.mark.parametrize("expression", [
    "( 3 + 2",
    "3 + 2 )",
])
def test_invalid_parentheses(expression):
    with pytest.raises(ValueError):
        isValid(expression)


# 7. Division by zero
def test_division_by_zero_parentheses():
    with pytest.raises(ZeroDivisionError):
        parse("10 ÷ ( 5 - 5 )")

# New test for parser go here
@pytest.mark.parametrize("expression, expected", [
    ("2 ^ 3", 8),
    ("2 x 3 ^ 2", 18),
    ("2 + 3 ^ 2", 11),
    ("( 2 + 3 ) ^ 2", 25),
])
def test_exponent(expression, expected):
    assert parse(expression) == expected

# New test for parser go here
@pytest.mark.parametrize("expression, expected", [
    ("2 ^ 3 ^ 2", 512),
    ("2 ^ 3 ^ 2 x 4", 2048),
    ("2 x 2 x 3 ^ 2 ^ 2 + 5", 329),
    ("10 - 2 ^ 3 + 4", 6),
    ("20 ÷ 2 ^ 2 + 3", 8),
    ("2 + 3 x 2 ^ 3 + 4", 30),
])
def test_power_tower(expression, expected):
    assert parse(expression) == expected


@pytest.mark.parametrize("expression, expected", [
    ("√ ( 9 )", 3),
    ("sin ( 30 )", 0.5),
    ("cos ( 60 )", 0.5),
    ("tan ( 45 )", 1),
    ("ln ( 1 )", 0),
    ("log ( 100 )", 2),
])
def test_scientific_functions(expression, expected):
    assert parse(expression) == pytest.approx(expected)

@pytest.mark.parametrize("expression, expected",[
    ("√ ( 4 + 5 )", 3),
    ("sin ( 30 + 60 )", 1),
    ("cos ( 0 ) + 2", 3),
    ("2 x tan ( 45 )", 2),
    ("ln ( log ( 100 ) )", 0.6931471805599453),
    ("log ( 10 ^ 3 )", 3),
])
def test_scientific_mixed(expression, expected):
    assert parse(expression) == pytest.approx(expected)