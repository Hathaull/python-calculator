import requests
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

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExpressionRequest(BaseModel):
    expression: str


class WeightedGradeRequest(BaseModel):
    graded_work: list[tuple[float, float]]
    final_grade_goal: float | None = None

class GPARequest(BaseModel):
    records: list[tuple[str, float]]

class StatisticsRequest(BaseModel):
    numbers: list[float]

@app.post("/verify")
def api_isValid(request: ExpressionRequest):
    try: 
        result = isValid(request.expression)
        return {"valid": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/calculate")
def api_parse(request: ExpressionRequest):
    try:
        result = parse(request.expression)
        return {"expression": result}
    except ZeroDivisionError:
        raise HTTPException(status_code=400, detail="Cannot divide by zero")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/currency")
def convert_currency(amount: float, from_currency: str, to_currency: str):
    try:
        url = f"https://api.frankfurter.dev/v2/rate/{from_currency}/{to_currency}"

        response = requests.get(url, timeout=5)
        response.raise_for_status()

        data = response.json()
        rate = data["rate"]

        return {"result": amount * rate}

    except requests.exceptions.RequestException:
        raise HTTPException(status_code=502, detail="Unable to retrieve exchange rates")

@app.get("/utilities")
def convert_utilities(amount: float, conversion_type: str, from_units: str, to_units: str):
    try:
        new_amount = converter(amount, conversion_type, from_units, to_units)
        return {"result": new_amount}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

#temperature
@app.get("/temperature")
def temperature(amount: float, from_units: str, to_units: str):
    try:
        new_temperature = round(convert_temperature(amount, from_units, to_units), 12)
        return {"result": new_temperature}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

#grades
@app.post("/grades/weighted")
def weighted_grade(data: WeightedGradeRequest):
    try:
        result = calculate_weighted_average(data.graded_work, data.final_grade_goal)
        return {"result": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

#gpa
@app.post("/grades/gpa")
def gpa(data: GPARequest):
    try:
        result = calculate_gpa(data.records)
        return {"result": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

#time difference 
@app.get("/dates/difference")
def date_difference(time1: date, time2: date | None = None):
    result = time_difference(time1, time2)
    return {"result": result.days}

#days from 
@app.get("/dates/daysfrom")
def date_from(days: int, start_date: date | None = None):
    result = days_from(days, start_date)
    return {"result": {
        "year": result.year,
        "month": result.month,
        "day": result.day
}}

#aggregate
@app.post("/aggregate")
def aggregate_data(data: StatisticsRequest):
    try:
        result = aggregate(data.numbers)
        return {"result": result}
    except ValueError as e: 
        raise HTTPException(status_code=400, detail=str(e))

