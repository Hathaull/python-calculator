"""Entry point for the Python Calculator desktop application."""
from .gui import CalculatorGUI
from .db import initialize_database


def main() -> None:
    """Start the calculator application."""
    #run gui
    initialize_database()
    app = CalculatorGUI()
    app.mainloop()

if __name__ == "__main__":
    main()
