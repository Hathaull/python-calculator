LETTER_GRADES = {
    "A+": 4.33,
    "A":  4.00,
    "A-": 3.67,
    "B+": 3.33,
    "B":  3.00,
    "B-": 2.67,
    "C+": 2.33,
    "C":  2.00,
    "C-": 1.67,
    "D":  1.00,
    "F":  0.00
}

def calculate_weighted_average(graded_work: list[tuple[float, float]], final_grade_goal : float | None = None) -> tuple[float, float | None]:
    current_weighted = 0
    grade_points = 0
    remaining_grade_needed = None
    # Validate grades and weights
    if not graded_work:
        raise ValueError("Graded work cannot be empty")

    if final_grade_goal is not None and not 0 <= final_grade_goal <= 100:
        raise ValueError("Final grade goal must be between 0 and 100")

    for grade, weight in graded_work:
        if 0 < weight <= 100 - current_weighted and 0 <= grade <= 100:
            current_weighted += weight
            grade_points += grade * (weight / 100)
        else:
            raise ValueError("Information entered incorrectly")

    weighted_grade = round((grade_points / current_weighted) * 100, 2)
    weighted_remaining = 100 - current_weighted

    if final_grade_goal is not None and weighted_remaining > 0:
        remaining_grade_needed =  round(((final_grade_goal - grade_points) * 100 / weighted_remaining),2)

    return weighted_grade, remaining_grade_needed

def calculate_gpa(records: list[tuple[str, float]]) -> tuple[str, float]:
    if not records:
        raise ValueError("Records cannot be empty")
    total_credits = 0
    gpa_points = 0

    for letter_grade, credits in records:
        if credits > 0 and letter_grade in LETTER_GRADES:
            total_credits += credits
            gpa_points += LETTER_GRADES[letter_grade] * credits
        else:
            raise ValueError("Invalid data")

    cumulative_gpa = gpa_points / total_credits

    for letter, minimum in LETTER_GRADES.items():
        if cumulative_gpa >= minimum:
            return (letter, round(cumulative_gpa,2))