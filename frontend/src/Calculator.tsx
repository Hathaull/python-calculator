import Keypad from "./Keypad";
import { Calculator as CalculatorIcon } from "lucide-react"
import { useState } from "react";

function Calculator() {
  const [expression, setExpression] = useState("0");
  
  return (
    <div className="flex flex-col gap-4 bg-[#091612] p-6 rounded-xl w-96 border-3 border-green-400">
      <div className="flex items-center gap-2">
        <CalculatorIcon size={28} color="#86efac"/>
        <h1 className="text-3xl">CALCULATOR</h1>
      </div>
      <input type="text" className="bg-green-950 w-full text-3xl p-4 rounded-lg text-right" value={expression} readOnly/>
      <Keypad/>
    </div>
  );
}

export default Calculator;