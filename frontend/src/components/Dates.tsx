import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

function Dates() {
    const [toggle, setToggle] = useState<boolean>(false)
    const [showResult, setShowResult] = useState<boolean>(false)
    const [activeInput, setActiveInput] = useState<string>("start");
    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("")
    const [numDays, setNumDays] = useState<string>("")
    const [newDate, setNewDate] = useState<string>("")
    const [days, setDays] = useState<number>(0)

    function handleInput(data: string){
        if(activeInput == "start"){
            setStartDate(prev => prev + data)
        }
        else if(activeInput == "end"){
            setEndDate(prev => prev + data)
        }
        else{
            if(data != "/"){
                setNumDays(prev => prev + data)
            }
        }
    }

    async function calculate(){
         let tempArr1 = startDate.split("/")
         tempArr1.reverse();
         let formattedStart = tempArr1.join("-")
        if (!toggle){
            let tempArr2 = endDate.split("/")
            tempArr2.reverse()
            let formattedEnd = tempArr2.join("-")

            const response = await fetch(`http://localhost:8000/dates/difference?time1=${formattedStart}&time2=${formattedEnd}`);  

            if(response.ok){
                const data = await response.json();
                setDays(data.result)
                setShowResult(true)
            }    
        }
        else{
            const response = await fetch(`http://localhost:8000/dates/daysfrom?days=${numDays}&start_date=${formattedStart}`);
           
         if(response.ok){
                setShowResult(true)
                const data = await response.json();
                let year = data.result.year
                let month = data.result.month
                let day = data.result.day
                let tmpArr = [day,month,year]
                setNewDate(tmpArr.join("/"))
            }

        }
    }

    function handleDelete(){
       if(activeInput == "start"){
            setStartDate(startDate.slice(0,-1))
        }
        else if(activeInput == "end"){
            setEndDate(endDate.slice(0,-1))
        }
        else{
            setNumDays(numDays.slice(0,-1))
        }
    }

    return (
        <>
             <div className="flex items-center gap-2 ">
                <Link to="/utilities">
                      <ArrowLeft size={28}/>
                </Link>
                <h1 className="text-2xl">
                      Dates
                </h1>
                <button onClick={() => {
                    setToggle(prev => !prev)
                    setShowResult(false)
                    setActiveInput("start")
                }}>
                    {toggle ? "Difference" : "Days From"}
                </button>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="startDate">Start date (DD/MM/YYYY)</label>
                <input value={startDate} id="startDate" onFocus={() => setActiveInput("start")} readOnly  placeholder="DD/MM/YYYY"
            />
            </div>
                {!toggle && (<div className="flex flex-col gap-2">
                <label htmlFor="endDate">End date (DD/MM/YYYY)</label>
                <input value={endDate} id="endDate" onFocus={() => setActiveInput("end")} readOnly  placeholder="DD/MM/YYYY"/> </div>)}
                {toggle && (<div className="flex flex-col gap-2"> <label htmlFor="daysFrom">Days from start date</label>
               <input value={numDays} id="daysFrom" onFocus={() => setActiveInput("days")} readOnly placeholder="1"/> </div>)}
            <div className="flex flex-col gap-2">
                {!toggle && showResult &&
                <>
                 <p>Difference</p>
                 <p>{days}</p>
                </>}
                {toggle && showResult &&
                <>
                <p>new date</p>
                <p>{newDate}</p>
                </>
                }
            </div>
            <div className="grid grid-cols-3 gap-2">
                <button onClick={() => handleInput("7")}>7</button>
                <button onClick={() => handleInput("8")}>8</button>
                <button onClick={() => handleInput("9")}>9</button>
               
                <button onClick={() => handleInput("4")}>4</button>
                <button onClick={() => handleInput("5")}>5</button>
                <button onClick={() => handleInput("6")}>6</button>
               
                <button onClick={() => handleInput("1")}>1</button>
                <button onClick={() => handleInput("2")}>2</button>
                <button onClick={() => handleInput("3")}>3</button>
               
                <button onClick={() => handleInput("/")}>/</button>
                <button onClick={() => handleInput("0")}>0</button>
                <button onClick={() => handleDelete()}>⌫</button>
                 
            </div>
            <button onClick={() => calculate()}>Calculate</button>
        </>
    )

}

export default Dates;