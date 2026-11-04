from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel 
from calculator.parser import parse, isValid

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