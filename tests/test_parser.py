import pytest
from calculator import parser as p

#Test functions for parser 
def test_parse_addition():
    assert p.parse("3 + 2") == 5.0

def test_parse_subtraction():
    assert p.parse("3 - 2") == 1.0

def test_parse_multiplication():
    assert p.parse("3 x 2") == 6.0

def test_parse_division():
    assert p.parse("3 ÷ 2") == 1.5

def test_negative():
    assert p.parse("3 x -2") == -6.0

def test_division_by_zero():
    with pytest.raises(ZeroDivisionError):
        p.parse("10 ÷ 0")

def test_invalid_decimal():
    with pytest.raises(ValueError):
        p.parse("3.2.5 + 2")


#Test functions for isValid
def test_isValid_valid_expression():
    assert p.isValid("3 x 6")

def test_isValid_invalid_expression():
    assert not p.isValid("3 + ")
