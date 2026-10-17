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