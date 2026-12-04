import Keypad from "./Keypad";
import Sidebar from "./Sidebar";
import History from "./History";
import { Calculator as CalculatorIcon } from "lucide-react";
import { HistoryIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";
import { useOutletContext } from "react-router";
import { Grid2X2 } from "lucide-react";
import { Link } from "react-router";
import { API_URL } from "../config";


export type Calculation = {
  expression: string;
  result: string;
};

type CalculatorContext = {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
};

function Calculator() {
  const [expression, setExpression] = useState("0");
  const [error, setError] = useState("");
  const [history, setHistory] = useState<Calculation[]>(() => {
    return JSON.parse(localStorage.getItem("history") ?? "[]");
  });
  const [historyOpen, setHistoryOpen] = useState(false);
  const [prevState, setPrevState] = useState("Standard");

  const inputRef = useRef<HTMLInputElement>(null);
  const { toggle, setToggle } = useOutletContext<CalculatorContext>();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.scrollLeft =
        inputRef.current.scrollWidth - inputRef.current.clientWidth;
    }
  }, [expression]);

  useEffect(() => {
    const historyJSON = JSON.stringify(history);
    localStorage.setItem("history", historyJSON);
  }, [history]);

  function processInput(entry: string): void {
    setError("");
    if (expression == "0" && isNumberInput(entry)) {
      setExpression(entry);
    } else {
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

      if (["+", "x", "-", "÷"].includes(entry)) {
        addOperation(entry);
      } else if (entry == "(" || entry == ")") {
        addBrackets(entry);
      } else {
        addDigit(entry);
      }
    }
  }

  function processScientific(entry: string): void {
    setError("");
    const lastIndex = expression.length - 1;
    if (entry == "xʸ") {
      addOperation("^");
    } else if (entry == "x²") {
      if (expression[lastIndex] != " " && addOperation("^")) {
        setExpression((prev) => prev + "2");
      }
    } else if (entry == "π" || entry == "e") {
      if (expression == "0" || expression[lastIndex] == " ")
        processInput(entry);
    } else {
      const sci = entry + " ( ";
      if (expression[lastIndex] == " ") {
        setExpression(expression + sci);
      } else if (expression == "0") {
        setExpression(sci);
      }
    }
  }

  function addHistory(entry: string): void {
    const lastIndex = expression.length - 1;
    if (expression[lastIndex] == " ") {
      setExpression(expression + entry);
    } else {
      setExpression(entry);
    }
  }

  function delHistory(): void {
    setHistory([]);
  }

  function addOperation(entry: string): boolean {
    const lastIndex = expression.length - 1;
    const op = " " + entry + " ";

    if (expression[lastIndex] == " ") {
      const lastop = expression[lastIndex - 1];
      if (lastop == "(" && entry != "-") {
        return false;
      }
      if (
        (lastop == "÷" || lastop == "x" || lastop == "(" || lastop == "^") &&
        entry == "-"
      ) {
        setExpression(expression + entry);
      } else {
        setExpression(expression.slice(0, lastIndex - 2) + op);
      }
    } else {
      setExpression(expression + op);
    }
    return true;
  }

  function addBrackets(entry: string): void {
    const lastIndex = expression.length - 1;
    if (entry == "(") {
      const bracket = entry + " ";
      if (expression[lastIndex] == " ") {
        setExpression(expression + bracket);
      } else if (expression == "0") {
        setExpression("( ");
      }
    } else if (
      entry == ")" &&
      (isNumberInput(expression[lastIndex]) || expression[lastIndex] == ")")
    ) {
      const bracket = " " + entry;
      setExpression(expression + bracket);
    }
  }

  function addDigit(entry: string): void {
    const lastIndex = expression.length - 1;
    if (
      isNumberInput(entry) &&
      expression.length >= 2 &&
      expression[lastIndex] == "0" &&
      expression[lastIndex - 1] == " "
    ) {
      setExpression(expression.slice(0, lastIndex) + entry);
    } else {
      if (expression[lastIndex] != ")") {
        setExpression(expression + entry);
      }
    }
  }

  function clearDisplay(): void {
    setError("");
    setExpression("0");
  }

  function backspace(): void {
    setError("");
    const lastIndex = expression.length - 1;

    if (lastIndex > 0 && expression != "( ") {
      if (["+", "x", "-", "÷"].includes(expression[lastIndex - 1])) {
        setExpression(expression.slice(0, lastIndex - 2));
      } else if (
        expression[lastIndex - 1] == "(" ||
        expression[lastIndex] == ")"
      ) {
        setExpression(expression.slice(0, lastIndex - 1));
      } else {
        setExpression(expression.slice(0, lastIndex));
      }
    } else {
      clearDisplay();
    }
  }

  async function calculate(): Promise<void> {
    if (Number.isFinite(Number(expression))) {
      return;
    }
    //API call for isValid
    try {
      const valid = await isValid(expression);
      if (valid) {
        const res = await parse(expression);
        const rounded = Number(Number(res).toFixed(12));
        setExpression(rounded.toString());
      } else {
        throw new Error("Invalid input");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid expression");
    }
  }

  async function isValid(exp: string): Promise<boolean> {
    const response = await fetch(`${API_URL}/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        expression: exp,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail);
    }

    const data = await response.json();
    return data.valid;
  }

  async function parse(exp: string): Promise<string> {
    const response = await fetch(`${API_URL}/calculate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        expression: exp,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail);
    }
    const data = await response.json();
    const newHistory = {
      expression: exp,
      result: data.expression,
    };

    setHistory([...history, newHistory]);
    return data.expression;
  }

  function isNumberInput(value: string): boolean {
    return "0123456789πe".includes(value) && value.length === 1;
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <CalculatorIcon size={28} className="text-[#83eda6]" />
        <h1 className="text-3xl font-bold">CalcForge</h1>
        <button
          className="ml-auto"
          onClick={() => {
            if (!historyOpen) {
              setPrevState(toggle ? "Scientific" : "Standard");
              setToggle(false);
            } else {
              setToggle(prevState === "Scientific");
            }
            setHistoryOpen(!historyOpen);
          }}
        >
          <HistoryIcon size={28} className="text-[#83eda6]"/>
        </button>
        <Link to="/utilities" onClick={() => setToggle(false)}>
          <Grid2X2 size={28} className="text-[#83eda6]"/>
        </Link>
        {historyOpen && (
          <button onClick={delHistory}>
            <Trash2 size={28} className="text-red-400"/>
          </button>
        )}
        {!historyOpen && (
          <>
            <button
              className={`calc-mode ${!toggle ? "calc-mode-active" : ""}`}
              onClick={() => setToggle(false)}
            >
              Standard
            </button>
            <button
              className={`calc-mode ${toggle ? "calc-mode-active" : ""}`}
              onClick={() => setToggle(!historyOpen)}
            >
              Scientific
            </button>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="text"
        className="bg-green-950 w-full text-[37.5px] p-4 rounded-lg text-right tabular-nums font-semibold"
        value={expression}
        readOnly
      />
      <p className="text-amber-400 text-xl h-7 flex justify-center">{error}</p>
      <div className="relative flex gap-2 p-2 justify-center">
        <Sidebar
          onPress={processScientific}
          scientific={toggle && !historyOpen}
        />
        <Keypad onPress={processInput} />
        {historyOpen && (
          <div className="absolute top-2 left-2 w-[73%] overflow-y-auto bottom-0 bg-[#091612] history-scroll">
            <History onPress={addHistory} currHistory={history} />
          </div>
        )}
      </div>
    </>
  );
}

export default Calculator;
