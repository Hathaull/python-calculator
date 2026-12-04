
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { API_URL } from "../config";

function Stats() {
    const [dataset, setDataset] = useState<string>("")
    const [showResult, setShowResult] = useState<boolean>(false);
    const [results, setResults] = useState({
        count: 0,
        sum: 0,
        mean: 0,
        median: 0,
        min: 0,
        max: 0,
        variance: 0,
        standard_deviation: 0
    });
   
    const stats = [
    ["Count", results.count],
    ["Sum", results.sum],
    ["Mean", results.mean],
    ["Median", results.median],
    ["Min", results.min],
    ["Max", results.max],
    ["Variance", results.variance],
    ["Std. dev.", results.standard_deviation]
    ];

    async function calculate(){
        const numbers = dataset.split(",").map(Number)
       
        const response = await fetch(`${API_URL}/aggregate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ numbers })
        });

        if (response.ok) {
            const data = await response.json();
            setResults(data.result);
            setShowResult(true);
        }
    }

    function handleDelete(){
        const newValue = dataset.slice(0,-1)
        setDataset(newValue)
    }
   
    function clear(){
        setDataset("")
    }

    function handleInput(data: string){
        setDataset(prev => prev + data)
    }

    return (
        <>
             <div className="flex items-center gap-2 mb-2">
                <Link to="/utilities">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2xl font-bold">
                      Statistics
                </h1>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="numList"  className="text-lg font-medium text-[#83eda6]">Enter comma-seperated numbers</label>
                <input className="bg-[#172c22] text-[#ffffff] text-2xl p-2 rounded-xl tabular-nums cursor-default font-semibold focus:outline-none h-16" value={dataset} id="numList" readOnly  placeholder="1, 2, 3"/>
            </div>
           
            {showResult && <div className="p-3 bg-[#172c22] rounded-xl">
                <h2 className="text-lg font-semibold text-center mb-2">Results</h2>
                <div className="grid grid-cols-2 gap-3">
                      {stats.map( ([name, stat]) => (
                            <div key={name} className="flex justify-between">
                                <p className="text-[#83eda6] font-medium">{name}</p>
                                <p className="font-semibold tabular-nums">{stat}</p>
                            </div>
                       ))}
               
                </div>
           </div>}
            <div className="grid grid-cols-4 gap-2 p-2">
                <button className="calc-button calc-number" onClick={() => handleInput("7")}>7</button>
                <button className="calc-button calc-number"onClick={() => handleInput("8")}>8</button>
                <button className="calc-button calc-number" onClick={() => handleInput("9")}>9</button>
                <button className="calc-button calc-clear" onClick={() => clear()}>C</button>

                <button className="calc-button calc-number" onClick={() => handleInput("4")}>4</button>
                <button className="calc-button calc-number" onClick={() => handleInput("5")}>5</button>
                <button className="calc-button calc-number" onClick={() => handleInput("6")}>6</button>
                <button className="calc-button calc-clear"onClick={() => handleDelete()}>⌫</button>

               
                <button className="calc-button calc-number" onClick={() => handleInput("1")}>1</button>
                <button className="calc-button calc-number" onClick={() => handleInput("2")}>2</button>
                <button className="calc-button calc-number" onClick={() => handleInput("3")}>3</button>
                <button className="calc-button calc-operation" onClick={() => handleInput("-")}>-</button>
               
                <button className="calc-button calc-number" onClick={() => handleInput(".")}>.</button>
                <button className="calc-button calc-number" onClick={() => handleInput("0")}>0</button>
                <button className="calc-button calc-number" onClick={() => handleInput("00")}>00</button>
                <button className="calc-button calc-operation" onClick={() => handleInput(",")}>,</button>
                 
            </div>
            <button className="calc-button calc-operation h-14!" onClick={() => calculate()}>Calculate</button>      
      </>
    )

}

export default Stats