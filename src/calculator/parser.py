"""Parse an operation after the equals button is pressed"""
from . import evaluator as ev

operations = {
        "+": ev.add,
        "x": ev.multiply, 
        "-": ev.subtract,
        "÷": ev.divide 
}

def parse(ex: str) -> float:
    for i in range(len(ex)): 
        entry = ex[i]
        if entry in operations:
            left = float(ex[:i])
            right = float(ex[i+1:])
            return operations[entry](left,right)
                
    return float(ex)

def isValid(ex: str) -> bool:
    parts = ex.split()
    opcount = 0 
    for i in range(len(parts)):
        if parts[i] in operations:
            opcount += 1
    numcount = len(parts) - opcount

    return True if opcount < numcount else False





