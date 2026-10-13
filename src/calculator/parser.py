"""Parse an operation after the equals button is pressed"""
from . import evaluator as ev

def parse(ex: str) -> float:
    #the first version of the parser will execute only 2 operand and one operation calculations 
    #the above is the core of every calculation so understanding it first is necessary 
    operations = {
        "+": ev.add,
        "x": ev.multiply, 
        "-": ev.subtract,
        "÷": ev.divide 
    }

    for i in range(len(ex)): 
        entry = ex[i]
        if entry in operations:
            left = float(ex[:i])
            right = float(ex[i+1:])
            return operations[entry](left,right)
                
    return float(ex)



