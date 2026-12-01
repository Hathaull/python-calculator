import { units } from "../data/units";
import { ArrowLeft } from "lucide-react";
import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { Link } from "react-router";


function Converter() {
    const { conversion = "length" } = useParams();
    const [fromValue, setFromValue] = useState<string>("0");
    const [selectedUnitFrom, setSelectedUnitFrom] = useState<string>(units[conversion][0][0])
   
    const [toValue, setToValue] = useState<string>("0");
    const [selectedUnitTo, setSelectedUnitTo] = useState<string>(units[conversion][1][0])

    async function handleInput(data: string){
        let newValue: string;

        if (fromValue === "0" && data !== ".") {
            newValue = data != "00" ? data: "0";
        } else {
            newValue = fromValue + data
        }
       
        setFromValue(newValue)
        await convertAPI(newValue)
    }

    useEffect(() => {
    convertAPI(fromValue);
    }, [selectedUnitFrom, selectedUnitTo]);

    async function handleDelete(){
        let newValue: string;

        if(fromValue.length == 1){
           newValue = "0"
        }
        else{
            newValue = fromValue.slice(0,-1)
        }
        setFromValue(newValue)
        await convertAPI(newValue)
    }

    async function clear(){
        setFromValue("0")
        await convertAPI("0")
    }

    async function convertAPI(newValue: string){
        let response: Response
        if (conversion == "temperature"){
             response = await fetch(`http://localhost:8000/temperature?amount=${newValue}&from_units=${selectedUnitFrom}&to_units=${selectedUnitTo}`)
        }
        else if (conversion == "currency"){
             response = await fetch(`http://localhost:8000/currency?amount=${newValue}&from_currency=${selectedUnitFrom}&to_currency=${selectedUnitTo}`)
        }
        else{
             response = await fetch(`http://localhost:8000/utilities?amount=${newValue}&conversion_type=${conversion}&from_units=${selectedUnitFrom}&to_units=${selectedUnitTo}   `
        )

        }
       
        const data = await response.json();
        setToValue(String(data.result))
       

    }
       

    return (
        <>
            <div className="flex items-center gap-2 ">
                <Link to="/utilities">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2x1">
                      {conversion} Converter
                </h1>
            </div>
            <div className="flex flex-col gap-2">
                <select  value={selectedUnitFrom} onChange={e => setSelectedUnitFrom(e.target.value)}>
                   {units[conversion].map(([unit, name]) => (
                        <option key={unit} value={unit}>{name}</option>
                    ))}
                </select>
                <input value={fromValue} readOnly />
           </div>
           <div className="flex flex-col gap-2">
                <select value={selectedUnitTo} onChange={e => setSelectedUnitTo(e.target.value)}>
                   {units[conversion].map(([unit, name]) => (
                        <option key={unit} value={unit}>{name}</option>
                    ))}
                </select>
                <input value={toValue} readOnly/>
           </div>
           <div className="grid grid-cols-4 gap-2">
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("7")}>
                       7
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("8")}>
                       8
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("9")}>
                       9
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => clear()}>
                       AC
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("4")}>
                       4
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("5")}>
                       5
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("6")}>
                       6
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleDelete()}>
                       x
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("1")}>
                       1
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("2")}>
                       2
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("3")}>
                       3
                </button>
                 <div />
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("00")}>
                       00
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput("0")}>
                       0
                </button>
                <button className="somecolor p-3 rounded-lg hover:hover_color cursor-pointer text-lg" onClick={() => handleInput(".")}>
                       .
                </button>
                <div />
           </div>
        </>)
}

export default Converter;