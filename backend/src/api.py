import requests
import time
from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel 
from datetime import date
from calculator.parser import parse, isValid
from utilities.conversion import converter
from utilities.temperature import convert_temperature
from utilities.grades import calculate_weighted_average, calculate_gpa
from utilities.time_difference import time_difference, days_from
from utilities.aggregate import aggregate

# Create FastAPI application
app = FastAPI()

# Middleware with allowed origin set to frontend react aoo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", 
                   "http://localhost:4173",
                   "https://calcforge-app.vercel.app"],
    allow_methods=["*"],
    allow_headers=["*"],
)

#for currency exchange rates - to improve performance 
currency_cache = {}


# Validate incoming header data using Pydantic
class ExpressionRequest(BaseModel):
    expression: str

class WeightedGradeRequest(BaseModel):
    graded_work: list[tuple[float, float]]
    final_grade_goal: float | None = None

class GPARequest(BaseModel):
    records: list[tuple[str, float]]

class StatisticsRequest(BaseModel):
    numbers: list[float]

# verify that an expression is valid in order to parse it
@app.post("/verify")
def api_isValid(request: ExpressionRequest):
    try: 
        result = isValid(request.expression)
        return {"valid": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# calculate the result of any scientific expression 
@app.post("/calculate")
def api_parse(request: ExpressionRequest):
    try:
        result = parse(request.expression)
        return {"expression": result}
    except ZeroDivisionError:
        raise HTTPException(status_code=400, detail="Cannot divide by zero")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# Use frankfurther API to convert currency rates that are up to date
@app.get("/currency")
def convert_currency(amount: float, from_currency: str, to_currency: str):
    try:
        url = f"https://api.frankfurter.dev/v2/rate/{from_currency}/{to_currency}"
        
        if (from_currency, to_currency) not in currency_cache:
            response = requests.get(url, timeout=5)
            response.raise_for_status()

            data = response.json()
            rate = data["rate"]
            currency_cache[(from_currency, to_currency)] = (rate, time.time())
        else:
            rate, fetched_at = currency_cache[(from_currency, to_currency)]
            if time.time() - fetched_at >= 3600: 
                response = requests.get(url, timeout=5)
                response.raise_for_status()
                data = response.json()
                rate = data["rate"]
                currency_cache[(from_currency, to_currency)] = (rate, time.time())

        result = amount * rate
        return {"result": round(result,2)}

    except requests.exceptions.RequestException:
        raise HTTPException(status_code=502, detail="Unable to retrieve exchange rates")

# Single function that can convert units for multiple metrics such as speed, length and volume
@app.get("/utilities")
def convert_utilities(amount: float, conversion_type: str, from_units: str, to_units: str):
    try:
        new_amount = converter(amount, conversion_type, from_units, to_units)
        return {"result": new_amount}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# Convert between temperature units (Celsius, Kelvin, Fahrenheit)
@app.get("/temperature")
def temperature(amount: float, from_units: str, to_units: str):
    try:
        new_temperature = convert_temperature(amount, from_units, to_units)
        return {"result": new_temperature}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# Take a list of graded work (assignments, exams, etc) with the relative weight of each, and an optional final grade goal and return the current average in percentage and the average remaining to achieve the goal
@app.post("/grades/weighted")
def weighted_grade(data: WeightedGradeRequest):
    try:
        result = calculate_weighted_average(data.graded_work, data.final_grade_goal)
        return {"result": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# Take a list of GPAs with accompanying credit (for each course) and return the average GPA as a string and float
@app.post("/grades/gpa")
def gpa(data: GPARequest):
    try:
        result = calculate_gpa(data.records)
        return {"result": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

# Takes two dates (year, month, day) and returns the number of days between them (second date defaults to the current date)
@app.get("/dates/difference")
def date_difference(time1: date, time2: date | None = None):
    result = time_difference(time1, time2)
    return {"result": result.days}

# Takes a number of days and a start date and returns a specific date (if date isn't specified it is set to current date)
@app.get("/dates/daysfrom")
def date_from(days: int, start_date: date | None = None):
    result = days_from(days, start_date)
    return {"result": {
        "year": result.year,
        "month": result.month,
        "day": result.day
}}

# Takes a list of floating point numbers and returns various aggregate data on the list (statistics)
@app.post("/aggregate")
def aggregate_data(data: StatisticsRequest):
    try:
        result = aggregate(data.numbers)
        return {"result": result}
    except ValueError as e: 
        raise HTTPException(status_code=400, detail=str(e))

