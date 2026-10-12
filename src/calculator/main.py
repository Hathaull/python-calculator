"""Entry point for the Python Calculator desktop application."""
from .gui import CalculatorGUI


def main() -> None:
    """Start the calculator application."""
    #run gui
    app = CalculatorGUI()
    app.mainloop()

if __name__ == "__main__":
    main()
