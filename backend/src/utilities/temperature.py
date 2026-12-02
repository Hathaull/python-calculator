temperature_units = {
    "K": (1, 0),
    "C": (1, 273.15),
    "F": (5/9, 273.15 - 32 * 5/9)
}

def convert_temperature(amount, input_unit, output_unit):
    if input_unit not in temperature_units or output_unit not in temperature_units:
        raise ValueError("Invalid temperature unit")
    
    input_scale, input_offset = temperature_units[input_unit]
    output_scale, output_offset = temperature_units[output_unit]

    kelvin = amount * input_scale + input_offset

    if kelvin < 0:
        raise ValueError("Temperature below absolute zero")

    result = (kelvin - output_offset) / output_scale

    return round(result,6)