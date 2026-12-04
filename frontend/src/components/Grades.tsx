import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import { API_URL } from "../config";

function Grades() {
    type Unit = [string, string];

    const [toggle, setToggle] = useState<boolean>(true)
    const [gradeInput, setGradeInput] = useState<string>("")
    const [weightInput, setWeightInput] = useState<string>("")
    const [creditInput, setCreditInput] = useState<string>("")
    const [currentGrades, setCurrentGrades] = useState<Unit[]>([])
    const [currentGPA, setCurrentGPA] = useState<Unit[]>([])
    const [totalCredits, setTotalCredits] = useState<number>(0)
    const [totalCourses, setTotalCourses] = useState<number>(0)
    const [cgpa, setCgpa] = useState<number>(0)
    const [averageGrade, setAverageGrade] = useState<number>(0)
    const [remainingGradeGoal, setRemainingGradeGoal] = useState<string>("")
    const [remainingNeeded, setRemainingNeeded] = useState<number>(0)
    const [calculated, setCalculated] = useState<boolean>(false)
    const [letterGradeInput, setLetterGradeInput] = useState<string>("B")
    const [activeInput, setActiveInput] = useState<string>("credits");

    const letterGrades: string[] = [
                "A+", "A", "A-",
                "B+", "B", "B-",
                "C+", "C", "C-",
                "D", "F"
        ]
   
       
        function switchMode(){
            const newToggle = !toggle;
            setToggle(newToggle);
            setActiveInput(newToggle ? "credits" : "grade");
            setCalculated(false);
        }

        function clear(){
            if(activeInput == "credits"){
                setCreditInput("")
            }
        }

        function handleDelete(){
               if(activeInput == "grade"){
                    setGradeInput(gradeInput.slice(0,-1))
                }
                else if(activeInput == "weight"){
                    setWeightInput(weightInput.slice(0,-1))
                }
                else if(activeInput == "credits"){
                    setCreditInput(creditInput.slice(0,-1))
                }
                else if(activeInput == "goal"){
                    setRemainingGradeGoal(remainingGradeGoal.slice(0,-1))
                }
        }

        function handleInput(data: string){
               if(activeInput == "grade"){
                    setGradeInput(prev => prev + data)
                }
                else if(activeInput == "weight"){
                    setWeightInput(prev => prev + data)
                }
                else if(activeInput == "credits"){
                    setCreditInput(prev => prev + data)
                }
                else if(activeInput == "goal"){
                    setRemainingGradeGoal(prev => prev + data)
                }
        }

        async function calculate(){
            if (!toggle){
                  const response = await fetch(`${API_URL}/grades/weighted`, {
                  method: "POST",
                  headers: {
                        "Content-Type": "application/json"
                    },
                 body: JSON.stringify({        
graded_work: currentGrades.map(([grade, weight]) => [Number(grade), Number(weight)]),
final_grade_goal: remainingGradeGoal === "" ? null : Number(remainingGradeGoal) })
        });

                if(response.ok){
                    const data = await response.json()
                    setAverageGrade(data.result[0]);
                    setRemainingNeeded(data.result[1]);
                    setCalculated(true)
                }

            }
            else{
                  const response = await fetch(`${API_URL}/grades/gpa`, {
                  method: "POST",
                  headers: {
                        "Content-Type": "application/json"
                    },
                 body: JSON.stringify({        
                  records: currentGPA.map(([grade, credits]) => [grade, Number(credits)])
                })
                });

                if(response.ok){
                    const data = await response.json();
                    setCgpa(data.result[1]);
                    setTotalCredits(
    currentGPA.reduce((total, [, credits]) => total + Number(credits), 0)
);
                    setTotalCourses(currentGPA.length)
                    setCalculated(true)
                }

            }

        }

        function addEntry(){
            if ( toggle ){
                setCurrentGPA(prev => [...prev, [letterGradeInput, creditInput]])
                setCreditInput("");
            }
            else{
                setCurrentGrades(prev => [...prev, [gradeInput, weightInput]])
                setGradeInput("");
                setWeightInput("");
            }
        }

        function removeEntry(index: number){
            if (toggle ){
                setCurrentGPA(prev => prev.filter((_, i) => i !== index))
            }
            else{
                setCurrentGrades(prev => prev.filter((_, i) => i !== index))
            }

        }
   
        return (
            <>
                 <div className="flex items-center gap-2 w-full mb-2">
                    <Link to="/utilities">
                          <ArrowLeft size={28}/>
                    </Link>
                    <h1 className="text-2xl font-bold">
                          Grades
                    </h1>
                    <button className="bg-[#172c22] text-[#83eda6] rounded-lg
           px-3 py-2 font-medium cursor-pointer
           hover:bg-[#234432] transition-colors ml-auto" onClick={() => switchMode()}>
                        {toggle ? "Course" : "GPA"}
                    </button>
                </div>
                <div className="flex flex-row gap-2 w-full">
                    {!toggle &&
                    <>
                     <div className="flex flex-col gap-2 min-w-0">
                         <label className="text-lg font-medium text-[#83eda6] text-center" htmlFor="gradeInput">Grade (%) </label>
                        <input className="utility-input rounded-t-xl" value={gradeInput} id="gradeInput" readOnly onFocus={() => setActiveInput("grade")}/>
                     </div>
                     <div className="flex flex-col gap-2 min-w-0">
                         <label className="text-lg font-medium text-[#83eda6] text-center" htmlFor="weightInput">Weight</label>
                        <input className="utility-input rounded-t-xl" value={weightInput} id="weightInput" readOnly onFocus={() => setActiveInput("weight")}/>
                     </div>
                      </>}
                    {toggle && <>
                     <div className="flex flex-col gap-2 flex-1">
                         <label className="text-lg font-medium text-[#83eda6] text-center" htmlFor="letterGrade">Letter grade</label>
                        <select className="utility-select rounded-b-xl text-2xl!" id="letterGrade" value={letterGradeInput} onChange={e => setLetterGradeInput(e.target.value)}>
                             {letterGrades.map(grade => (
                                    <option key={grade} value={grade}>
                                        {grade}
                                    </option>
                              ))}
                        </select>
                     </div>
                     <div className="flex flex-col gap-2 flex-1 min-w-0">
                         <label className="text-lg font-medium text-[#83eda6] text-center" htmlFor="creditInput">Credits</label>
                        <input className="utility-input rounded-t-xl" value={creditInput} id="creditInput" readOnly onFocus={() => setActiveInput("credits")}/>
                     </div>
                    </>}
                     <button className="bg-[#15803d] hover:bg-[#16a34a] rounded-lg
           p-3 cursor-pointer transition-colors self-end" onClick={addEntry}>
                          <Plus size={24}/>
                     </button>
                </div>
                <div className="flex flex-row gap-2 overflow-x-auto w-full utility-scrollbar">
                   {!toggle && currentGrades.map( ([grade, weight], index) => (
                        <div key={index} className="flex flex-col gap-1 shrink-0 bg-[#172c22] rounded-lg p-3 min-w-[115px]">
                            <div className="flex items-center justify-between">
                                <p className="text-[#83eda6] font-medium">Grade: {grade}</p>
                                <button className=" text-red-400 hover:text-red-300 cursor-pointer" onClick={() => removeEntry(index)}>×</button>
                            </div>
                            <p className="text-white font-semibold">Weight: {weight}</p>
                        </div>
   
                    ))}
                    {toggle && currentGPA.map( ([grade, credits], index) => (
                        <div key={index} className="flex flex-col gap-1 shrink-0 bg-[#172c22] rounded-lg p-3 min-w-[110px]">
                            <div className="flex items-center justify-between">
                                <p className="text-[#83eda6] font-semibold">Grade: {grade}</p>
                                <button className=" text-red-400 hover:text-red-300 cursor-pointer" onClick={() => removeEntry(index)}>×</button>
                            </div>
                            <p className="text-white font-medium">Credits: {credits}</p>
                        </div>
   
                    ))}
                </div>
                {calculated && (<div className="flex flex-row gap-2 bg-[#172c22] rounded-xl p-3">
                    {toggle && <> <div className="flex flex-col gap-2 flex-1 items-center">
                        <div className="flex">
                           <p className="text-[#83eda6] font-medium">Courses:</p>
                           <p className="font-semibold tabular-nums px-2">{totalCourses}</p>
                        </div>
                        <div className="flex">
                           <p  className="text-[#83eda6] font-medium">Credits:</p>
                           <p className="font-semibold tabular-nums px-2">{totalCredits}</p>
                        </div>
                    </div>
                   
                    <div className="flex flex-col gap-2 flex-1 items-center justify-center">
                        <div className="flex">
                           <p className="text-[#83eda6] font-medium">GPA:</p>
                           <p className="font-semibold tabular-nums px-2">{cgpa} / 4.33</p>
                        </div>
                    </div> </>}
                     {!toggle && <> <div className="flex flex-col gap-2 flex-1 items-center">
                        <div className="flex justify-between items-center">
                           <p className="text-[#83eda6] font-medium mr-2">Goal (%:)</p>
                           <input className="bg-[#091612] rounded-lg w-15 p-2 text-center font-semibold tabular-nums"value={remainingGradeGoal} readOnly onFocus={() => setActiveInput("goal")}/>
                        </div>
                        <div className="flex">
                           <p  className="text-[#83eda6] font-medium">Required Grade:</p>
                           <p className="font-semibold tabular-nums px-2">{remainingNeeded}</p>
                        </div>
                    </div>
                   
                     <div className="flex flex-col gap-2 flex-1 items-center justify-center">
                        <div className="flex">
                           <p  className="text-[#83eda6] font-medium">Average grade:</p>
                           <p className="font-semibold tabular-nums px-2">{averageGrade}%</p>
                        </div>
                    </div> </>}
   
                </div>)}
            <div className="grid grid-cols-3 gap-2 p-2">
                    <button className="calc-button calc-number" onClick={() => handleInput("7")}>7</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("8")}>8</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("9")}>9</button>
                   
                    <button className="calc-button calc-number" onClick={() => handleInput("4")}>4</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("5")}>5</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("6")}>6</button>
                   
                    <button className="calc-button calc-number" onClick={() => handleInput("1")}>1</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("2")}>2</button>
                    <button className="calc-button calc-number" onClick={() => handleInput("3")}>3</button>
                   
                    {!toggle && <button className="calc-button calc-number" onClick={() => handleInput(".")}>.</button>}
                    {toggle && <button className="calc-button calc-clear" onClick={() => clear()}>C</button>}
                    <button className="calc-button calc-number" onClick={() => handleInput("0")}>0</button>
                    <button className="calc-button calc-clear" onClick={() => handleDelete()}>⌫</button>
            </div>
            <button className="calc-button calc-operation h-14!" onClick={() => calculate()}>Calculate</button>
           
        </>
    )

}

export default Grades