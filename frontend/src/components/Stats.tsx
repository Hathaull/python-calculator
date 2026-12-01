
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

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
       
        const response = await fetch("http://localhost:8000/aggregate", {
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
             <div className="flex items-center gap-2 ">
                <Link to="/utilities">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2xl">
                      Statistics
                </h1>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="numList">Enter comma-seperated numbers</label>
                <input value={dataset} id="numList" readOnly  placeholder="1, 2, 3"/>
            </div>
           
            {showResult && <div>
                <h2>Results</h2>
                <div className="grid grid-cols-2 gap-3">
                      {stats.map( ([name, stat]) => (
                            <div key={name} className="flex justify-between">
                                <p>{name}</p>
                                <p>{stat}</p>
                            </div>
                       ))}
               
                </div>
           </div>}
            <div className="grid grid-cols-4 gap-2">
                <button onClick={() => handleInput("7")}>7</button>
                <button onClick={() => handleInput("8")}>8</button>
                <button onClick={() => handleInput("9")}>9</button>
                <button onClick={() => clear()}>C</button>

                <button onClick={() => handleInput("4")}>4</button>
                <button onClick={() => handleInput("5")}>5</button>
                <button onClick={() => handleInput("6")}>6</button>
                <button onClick={() => handleDelete()}>⌫</button>

               
                <button onClick={() => handleInput("1")}>1</button>
                <button onClick={() => handleInput("2")}>2</button>
                <button onClick={() => handleInput("3")}>3</button>
                <button onClick={() => handleInput("-")}>-</button>
               
                <button onClick={() => handleInput(".")}>.</button>
                <button onClick={() => handleInput("0")}>0</button>
                <button onClick={() => handleInput("00")}>00</button>
                <button onClick={() => handleInput(",")}>,</button>
                 
            </div>
            <button onClick={() => calculate()}>Calculate</button>      
      </>
    )

}

export default Stats