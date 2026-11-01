import Keypad from "./Keypad";
import { Calculator as CalculatorIcon } from "lucide-react"
import { useState } from "react";

function Calculator() {
  const [expression, setExpression] = useState("0");

  function processInput(entry: string): void {
        if(expression == "0" && isNumberInput(entry)){
            setExpression(entry);
        }
        else{
            switch (entry) {
                case "C":
                    clearDisplay();
                    return;
                case "⌫":
                    backspace();
                    return;
                case "=":
                    calculate();
                    return;
            } 

            if (["+", "x", "-", "÷"].includes(entry)){
                addOperation(entry)
            }
            else if (entry == "(" || entry == ")"){
                addBrackets(entry)
            }
            else{
                addDigit(entry)
            }
        }
  }

  function addOperation(entry: string): void {
   //
   const lastIndex = expression.length - 1
   const op = " "+entry+" "

   if (expression[lastIndex] == " "){
    const lastop = expression[lastIndex-1]
    if ((lastop == "÷" || lastop == "x" || lastop == "(") && entry == "-"){
      setExpression(expression+entry)
    }
    else{
      setExpression(expression.slice(0,lastIndex-2)+op)
    }
   } else{
    setExpression(expression+op)
   }
  }

  function addBrackets(entry: string): void {
    const lastIndex = expression.length - 1
    if(entry == "("){
      const bracket = entry+" "
      if (expression[lastIndex] == " "){
        setExpression(expression+bracket)
      } 
      else if (expression == "0"){
        setExpression("( ")
      }
    }
    else if (entry == ")" && (isNumberInput(expression[lastIndex]) || expression[lastIndex] == ")")){
      const bracket = " "+entry
      setExpression(expression+bracket)
    }

  }

  function addDigit(entry: string): void{
    const lastIndex = expression.length - 1
    if (isNumberInput(entry) && expression.length >= 2 && expression[lastIndex] == "0" && expression[lastIndex-1] == " "){
      setExpression(expression.slice(0, lastIndex)+entry)
    }
    else{
      if (expression[lastIndex] != ")"){
        setExpression(expression+entry)
      }
    }
  }

  function clearDisplay(): void{
    setExpression("0");
  }

  function backspace(): void{
    const lastIndex = expression.length - 1

    if (lastIndex > 0 && expression != "( "){
        if(["+", "x", "-", "÷"].includes(expression[lastIndex-1])){
            setExpression(expression.slice(0, lastIndex-2))
        }else if(expression[lastIndex-1] == "(" || expression[lastIndex] == ")"){
            setExpression(expression.slice(0, lastIndex-1))
        }else{
            setExpression(expression.slice(0, lastIndex))
        }
    }
    else{
        clearDisplay()
    }
  }

  function calculate(): void{
    //API call for isValid

    //API call for parse

    //Handle exceptions

    //Set expression to res 
  }

  function isNumberInput(value: string): boolean {
    return "0123456789".includes(value)  && value.length === 1;
  }
  
  return (
    <div className="flex flex-col gap-4 bg-[#091612] p-6 rounded-xl w-96 border-3 border-green-400">
      <div className="flex items-center gap-2">
        <CalculatorIcon size={28} color="#86efac"/>
        <h1 className="text-3xl">CALCULATOR</h1>
      </div>
      <input type="text" className="bg-green-950 w-full text-3xl p-4 rounded-lg text-right" value={expression} readOnly/>
      <Keypad onPress={processInput}/>
    </div>
  );
}

export default Calculator;