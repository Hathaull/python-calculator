from calculator import evaluator as ev
import pytest

def test_addition():
    assert ev.add(3, 2) == 5

def test_subtraction():
    assert ev.subtract(3, 2) == 1

def test_multiplication():
    assert ev.multiply(3, 2) == 6

def test_division():
    assert ev.divide(3, 2) == 1.5

def test_power():
    assert ev.power(2, 3) == 8

def test_sqrt():
    assert ev.sqrt(25) == 5

def test_sin():
    assert ev.sin(90) == pytest.approx(1)

def test_cos():
    assert ev.cos(0) == pytest.approx(1)

def test_tan():
    assert ev.tan(45) == pytest.approx(1)

def test_ln():
    assert ev.ln(1) == 0

def test_log():    
    assert ev.log(100) == 2

#Invalid cases 

def test_division_by_zero():
    with pytest.raises(ZeroDivisionError):
        ev.divide(5, 0)

def test_sqrt_negative():
    with pytest.raises(ValueError):
        ev.sqrt(-9)

def test_ln_invalid():
    with pytest.raises(ValueError):
        ev.ln(0)

    with pytest.raises(ValueError):
        ev.log(0)

def test_tan_undefined():
    with pytest.raises(ValueError):
        ev.tan(90)
