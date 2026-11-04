import pytest
from calculator.gui import CalculatorGUI

# Create a fresh CalculatorGUI for each test and destroy it afterward
@pytest.fixture
def app():
    calculator = CalculatorGUI()
    yield calculator
    calculator.destroy()

def test_clear(app):
    app.add_entry("5")
    app.clear()
    assert app.input.get() == "0"

def test_replace_initial_zero(app):
    app.add_entry("5")
    assert app.input.get() == "5"


def test_operation(app):
    app.add_entry("7")
    app.add_entry("+")
    app.add_entry("5")
    app.calc()
    assert app.input.get() == "12"

def test_negative_integer(app):
      app.add_entry("6")
      app.add_entry("x")
      app.add_entry("-")
      app.add_entry("4")
      app.calc()
      assert app.input.get() == "-24"

def test_update_operator(app):
     app.add_entry("3")
     app.add_entry("+")
     app.add_entry("x")
     assert app.input.get() == "3 x "

def test_multiple_digits(app):
    app.add_entry("1")
    app.add_entry("2")
    app.add_entry("3")
    assert app.input.get() == "123"

def test_replace_second_operand_zero(app):
    app.add_entry("3")
    app.add_entry("÷")
    app.add_entry("0")
    app.add_entry("5")
    assert app.input.get() == "3 ÷ 5"

def test_del(app):
     app.add_entry("5")
     app.add_entry("x")
     app.del_entry()
     assert app.input.get() == "5"

def test_delete_last_digit(app):
    app.add_entry("1")
    app.add_entry("2")
    app.del_entry()
    assert app.input.get() == "1"

def test_delete_final_digit(app):
    app.add_entry("5")
    app.del_entry()
    assert app.input.get() == "0"


def test_division_by_zero_error(app):
    app.add_entry("3")
    app.add_entry("÷")
    app.add_entry("0")
    app.calc()

    assert app.error_label.cget("text") == "Cannot divide by zero"
    assert app.input.get() == "3 ÷ 0"


def test_invalid_expression_error(app):
    app.update_input("3 + + 2")
    app.calc()

    assert app.error_label.cget("text") == "Invalid Expression"
    assert app.input.get() == "3 + + 2"

def test_clear_hides_error(app):
    app.update_input("3 ÷ 0")
    app.calc()

    app.clear()

    assert app.input.get() == "0"
    assert not app.error_label.winfo_manager()

# 1. Simple parentheses and calculation
def test_simple_parentheses(app):
    for entry in ["(", "3", "+", "5", ")", "x", "2"]:
        app.add_entry(entry)

    assert app.input.get() == "( 3 + 5 ) x 2"

    app.calc()
    assert app.input.get() == "16"


# 2. Nested parentheses
def test_nested_parentheses(app):
    for entry in ["3", "x", "(", "5", "+", "(", "2", "x", "4", ")", ")"]:
        app.add_entry(entry)

    assert app.input.get() == "3 x ( 5 + ( 2 x 4 ) )"

    app.calc()
    assert app.input.get() == "39"


# 3. Negative number inside parentheses
def test_negative_parentheses(app):
    for entry in ["(", "-", "5", "+", "3", ")"]:
        app.add_entry(entry)

    assert app.input.get() == "( -5 + 3 )"

    app.calc()
    assert app.input.get() == "-2"


# 4. Backspace with parentheses
def test_delete_parentheses(app):
    for entry in ["(", "3", "+", "2", ")"]:
        app.add_entry(entry)

    app.del_entry()
    assert app.input.get() == "( 3 + 2"

    app.del_entry()
    assert app.input.get() == "( 3 + "

    app.clear()
    assert app.input.get() == "0"


# 5. Invalid parentheses error
def test_unmatched_parentheses_error(app):
    for entry in ["(", "3", "+", "2"]:
        app.add_entry(entry)

    app.calc()

    assert app.error_label.cget("text") == "Mismatched parenthesis"
    assert app.input.get() == "( 3 + 2"


# 6. Division by zero inside parentheses
def test_parentheses_division_by_zero(app):
    for entry in ["1", "0", "÷", "(", "5", "-", "5", ")"]:
        app.add_entry(entry)

    app.calc()

    assert app.error_label.cget("text") == "Cannot divide by zero"
    assert app.input.get() == "10 ÷ ( 5 - 5 )"

    


