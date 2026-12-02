from .units import CONVERSIONS

def converter(amount : float, conversion_type : str, from_units: str, to_units: str) -> float:
    if conversion_type not in CONVERSIONS:
        raise ValueError("Invalid conversion category")

    from_unit = CONVERSIONS[conversion_type][from_units]
    to_unit = CONVERSIONS[conversion_type][to_units]
    result = amount * (from_unit / to_unit)
    formatted = format(result, ".12g")

    return float(formatted)


