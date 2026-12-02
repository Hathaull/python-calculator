
def calculate_count(numbers): 
    return len(numbers)
    
def calculate_sum(numbers):
    total = 0
    for num in numbers:
        total += num
    return total 

def calculate_mean(numbers):
    total = 0
    count = 0
    for num in numbers:
        total += num
        count += 1
    return total / count

def calculate_median(numbers):
    ordered = sorted(numbers)
    count = calculate_count(numbers)
    if count % 2 == 0:
        leftmiddle = ordered[count // 2 - 1]
        rightmiddle = ordered[count // 2]
        median = (leftmiddle + rightmiddle) / 2
    else:
        median = ordered[count // 2]

    return median

def calculate_min(numbers):
    min = numbers[0]
    for num in numbers:
        if num < min:
            min = num
    return min

def calculate_max(numbers): 
    max = numbers[0]
    for num in numbers:
        if num > max:
            max = num
    return max 
     
def calculate_variance(numbers): 
    mean = calculate_mean(numbers)
    size = calculate_count(numbers)
    total_squared_difference = 0
    for num in numbers:
        total_squared_difference += (num - mean) ** 2

    return total_squared_difference / size

def calculate_standarddev(numbers):
    return calculate_variance(numbers) ** 0.5

def aggregate(numbers : list[float]) -> dict: 
    if not numbers:
        raise ValueError("Numbers cannot be empty")
    return {
            "count": calculate_count(numbers),
            "sum": round(calculate_sum(numbers), 6),
            "mean": round(calculate_mean(numbers), 6),
            "median": round(calculate_median(numbers), 6),
            "min": round(calculate_min(numbers), 6),
            "max": round(calculate_max(numbers), 6),
            "variance": round(calculate_variance(numbers), 6),
            "standard_deviation": round(calculate_standarddev(numbers), 6)
    }

