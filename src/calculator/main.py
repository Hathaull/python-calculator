"""Entry point for the Python Calculator desktop application."""
from . import evaluator as ev

def main() -> None:
    """Start the calculator application."""
    x = 3
    y = 2
    print(ev.add(x,y))
    print(ev.subtract(x,y))
    print(ev.multiply(x,y))
    print(ev.divide(x,y))

if __name__ == "__main__":
    main()