
"""Parse an operation after the equals button is pressed."""

from . import evaluator as ev
import math


operations = {
    "+": (ev.add, 1),
    "x": (ev.multiply, 2),
    "-": (ev.subtract, 1),
    "÷": (ev.divide, 2),
    "^": (ev.power, 3),
}

scientific_functions = {
    "√": ev.sqrt,
    "sin": ev.sin,
    "cos": ev.cos,
    "tan": ev.tan,
    "ln": ev.ln,
    "log": ev.log
}

constants = {
    "π": math.pi,
    "e": math.e
}

highest = max(value[1] for value in operations.values())


def is_number(s):
    try:
        float(s)
        return True
    except ValueError:
        return False


def bracket(ex: str, curr_index: int) -> tuple[float, int]:
    bracket_count = 0
    parts = ex.split()

    if len(parts) >= 2 and parts[0] == "(" and parts[1] == ")":
        raise ValueError("Empty expression")

    for i, token in enumerate(parts):
        if token == "(":
            bracket_count += 1
        elif token == ")":
            bracket_count -= 1

        if bracket_count == 0:
            inner_exp = " ".join(parts[1:i])
            return (parse(inner_exp), curr_index + i)


def parse(ex: str) -> float:
    num_stack = []
    op_stack = []
    parts = ex.split()
    curr_op = ""
    i = 0
    while i < len(parts):
        curr_token = parts[i]
        if curr_token in scientific_functions:
            if i+1 < len(parts) and parts[i+1] == "(":
                remaining = " ".join(parts[i+1:])
                result, i = bracket(remaining, i+1)
                curr_token = scientific_functions[curr_token](result)
            else: 
                raise ValueError("Scientific function requires parentheses")
                
        if curr_token == "(":
            remaining = " ".join(parts[i:])
            curr_token, i = bracket(remaining, i)

        if curr_token in operations:
            if ((len(num_stack) - len(op_stack)) == 1
                and curr_op
                and operations[curr_op][1] >= operations[curr_token][1]
                and not (curr_op == "^" and curr_token == "^")
            ):
                if (curr_op == "^"):
                    #Unwind 
                    while (operations[curr_op][1] >= operations[curr_token][1]):
                        calculate(num_stack, op_stack)
                        if op_stack:
                                curr_op = op_stack[-1]
                        else:
                                break
                else: 
                    calculate(num_stack, op_stack)

            op_stack.append(curr_token)
            curr_op = curr_token
        elif curr_token in constants:
            num_stack.append(constants[curr_token])
        elif is_number(curr_token):
            num_stack.append(float(curr_token))
        else:
            raise ValueError("Invalid token") 
         

        i += 1

    while op_stack:
        calculate(num_stack, op_stack)

    return num_stack.pop()


def calculate(numbers: list[float], operators: list[str]) -> None:
    right = numbers.pop()
    left = numbers.pop()
    op = operators.pop()
    result = operations[op][0](left, right)
    numbers.append(result)


# Pre-BEDMAS function
def chained_operations(ex: str) -> float:
    parts = ex.split()
    accumulator = float(parts[0])

    for i in range(1, len(parts)):
        if parts[i] in operations:
            curr_op = parts[i]
        else:
            right_operand = float(parts[i])
            accumulator = operations[curr_op][0](accumulator, right_operand)

    return accumulator


def isValid(ex: str) -> bool:
    parts = ex.split()
    opcount = 0
    bracketcount = 0 
    has_bracket_error = False

    #check 
    for i in range(len(parts)):
        if parts[i] in operations:
            opcount += 1
        if parts[i] == "(" or parts[i] == ")":
            bracketcount += 1

    bracket_balance = 0

    for i in range(len(parts)):
         if parts[i] == "(":
                bracket_balance += 1
         elif parts[i] == ")":
                bracket_balance -= 1

         if bracket_balance < 0:
             has_bracket_error = True

    if bracket_balance != 0:
        has_bracket_error = True

    if has_bracket_error:
        raise ValueError("Mismatched parenthesis")

    numcount = len(parts) - opcount - bracketcount

    return True if opcount < numcount else False
