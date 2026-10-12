"""Entry point for the Python Calculator desktop application."""
from . import evaluator as ev
from .gui import CalculatorGUI


def main() -> None:
    """Start the calculator application."""
    #evaluator quick test
    x = 3
    y = 2
    print(ev.add(x, y))
    print(ev.subtract(x, y))
    print(ev.multiply(x, y))
    print(ev.divide(x, y))

    #run gui
    app = CalculatorGUI()
    app.mainloop()


if __name__ == "__main__":
    main()
