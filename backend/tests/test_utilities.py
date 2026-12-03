import pytest
from datetime import date, timedelta

from utilities.aggregate import aggregate
from utilities.conversion import converter
from utilities.grades import calculate_weighted_average, calculate_gpa
from utilities.temperature import convert_temperature
from utilities.time_difference import time_difference, days_from


# ==================== STATISTICS ====================

def test_aggregate():
    result = aggregate([1, 2, 3, 4])

    assert result == {
        "count": 4,
        "sum": 10,
        "mean": 2.5,
        "median": 2.5,
        "min": 1,
        "max": 4,
        "variance": 1.25,
        "standard_deviation": 1.118034
    }


def test_aggregate_odd():
    result = aggregate([3, -1, 1])

    assert result["median"] == 1
    assert result["min"] == -1
    assert result["mean"] == 1


def test_aggregate_single():
    result = aggregate([5])

    assert result["count"] == 1
    assert result["median"] == 5
    assert result["variance"] == 0
    assert result["standard_deviation"] == 0


def test_aggregate_empty():
    with pytest.raises(ValueError):
        aggregate([])


# ==================== CONVERSIONS ====================

@pytest.mark.parametrize("amount, from_unit, to_unit, expected", [
    (1, "m", "cm", 100),
    (250, "cm", "m", 2.5),
    (5, "m", "m", 5),
    (0, "m", "cm", 0)
])
def test_converter(amount, from_unit, to_unit, expected):
    assert converter(amount, "length", from_unit, to_unit) == expected


def test_invalid_conversion():
    with pytest.raises(ValueError):
        converter(10, "invalid", "m", "cm")


# ==================== COURSE GRADES ====================

def test_weighted_average():
    result = calculate_weighted_average([(80, 25), (100, 25)])

    assert result == (90, None)


def test_weighted_average_goal():
    result = calculate_weighted_average(
        [(80, 25), (100, 25)], 85
    )

    assert result == (90, 80)


def test_completed_course():
    assert calculate_weighted_average([(80, 100)], 90) == (80, None)


@pytest.mark.parametrize("records, goal", [
    ([], None),
    ([(110, 50)], None),
    ([(80, 0)], None),
    ([(80, 60), (90, 50)], None),
    ([(80, 50)], 110)
])
def test_invalid_weighted_average(records, goal):
    with pytest.raises(ValueError):
        calculate_weighted_average(records, goal)


# ==================== GPA ====================

def test_gpa():
    assert calculate_gpa([("A", 3), ("B", 1)]) == ("A-", 3.75)


def test_gpa_zero():
    assert calculate_gpa([("F", 3)]) == ("F", 0)


@pytest.mark.parametrize("records", [
    [],
    [("Z", 3)],
    [("A", 0)],
    [("B", -3)]
])
def test_invalid_gpa(records):
    with pytest.raises(ValueError):
        calculate_gpa(records)


# ==================== TEMPERATURE ====================

@pytest.mark.parametrize("amount, from_unit, to_unit, expected", [
    (0, "C", "F", 32),
    (100, "C", "F", 212),
    (32, "F", "C", 0),
    (-40, "C", "F", -40),
    (0, "C", "K", 273.15),
    (0, "K", "C", -273.15)
])
def test_temperature(amount, from_unit, to_unit, expected):
    assert convert_temperature(amount, from_unit, to_unit) == expected


def test_invalid_temperature():
    with pytest.raises(ValueError):
        convert_temperature(10, "invalid", "C")

    with pytest.raises(ValueError):
        convert_temperature(-274, "C", "K")


# ==================== DATES ====================

def test_time_difference():
    start = date(2026, 1, 1)
    end = date(2026, 1, 31)

    assert time_difference(start, end) == timedelta(days=30)
    assert time_difference(end, start) == timedelta(days=30)
    assert time_difference(start, start) == timedelta(days=0)


@pytest.mark.parametrize("days, start, expected", [
    (1, date(2024, 2, 28), date(2024, 2, 29)),
    (1, date(2026, 12, 31), date(2027, 1, 1)),
    (-1, date(2026, 2, 1), date(2026, 1, 31)),
    (0, date(2026, 1, 1), date(2026, 1, 1))
])
def test_days_from(days, start, expected):
    assert days_from(days, start) == expected