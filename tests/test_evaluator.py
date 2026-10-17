from calculator import evaluator as ev

def test_addition():
    assert ev.add(3, 2) == 5

def test_subtraction():
    assert ev.subtract(3, 2) == 1

def test_multiplication():
    assert ev.multiply(3, 2) == 6

def test_division():
    assert ev.divide(3, 2) == 1.5