"""Core arithmetic operations for Python Calculator."""
import math

def add(a: float, b: float) -> float:
    """Return the sum of two numbers."""
    return a+b


def subtract(a: float, b: float) -> float:
    """Return the difference between two numbers."""
    return a-b


def multiply(a: float, b: float) -> float:
    """Return the product of two numbers."""
    return a*b


def divide(a: float, b: float) -> float:
    """Return the quotient of two numbers."""
    return a/b

def power(a: float, b: float) -> float:
    """Return a raised to the power of b."""
    return a ** b

def sqrt(a: float) -> float:
    """Return the square root of a."""
    return math.sqrt(a)

def sin(a: float) -> float:
    """Return the sine of an angle in degrees."""
    return math.sin(math.radians(a))

def cos(a: float) -> float:
    """Return the cosine of an angle in degrees."""
    return math.cos(math.radians(a))

def tan(a: float) -> float:
    """Return the tangent of an angle in degrees."""
    if abs(cos(a)) < 1e-9:
        raise ValueError("math domain error: tangent is undefined at this angle")
    return math.tan(math.radians(a))

def ln(a: float) -> float:
    """Return the natural logarithm of a."""
    return math.log(a)

def log(a: float) -> float:
    """Return the base-10 logarithm of a."""
    return math.log10(a) 