import requests
from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel 
from calculator.parser import parse, isValid
from utilities.conversion import converter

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