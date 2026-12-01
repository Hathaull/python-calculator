import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Plus } from "lucide-react";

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
                  const response = await fetch("http://localhost:8000/grades/weighted", {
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
                  const response = await fetch("http://localhost:8000/grades/gpa", {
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
                 <div className="flex items-center gap-2 w-full">
                    <Link to="/utilities">
                          <ArrowLeft size={28}/>
                    </Link>
                    <h1 className="text-2xl">
                          Grades
                    </h1>
                    <button className="ml-auto" onClick={() => switchMode()}>
                        {toggle ? "Course" : "GPA"}
                    </button>
                </div>
                <div className="flex flex-row gap-2 w-full">
                    {!toggle &&
                    <>
                     <div className="flex flex-col gap-2">
                         <label htmlFor="gradeInput">Grade (%) </label>
                        <input value={gradeInput} id="gradeInput" readOnly onFocus={() => setActiveInput("grade")}/>
                     </div>
                     <div className="flex flex-col gap-2">
                         <label htmlFor="weightInput">Weight</label>
                        <input value={weightInput} id="weightInput" readOnly onFocus={() => setActiveInput("weight")}/>
                     </div>
                      </>}
                    {toggle && <>
                     <div className="flex flex-col gap-2">
                         <label htmlFor="letterGrade">Letter grade</label>
                        <select id="letterGrade" value={letterGradeInput} onChange={e => setLetterGradeInput(e.target.value)}>
                             {letterGrades.map(grade => (
                                    <option key={grade} value={grade}>
                                        {grade}
                                    </option>
                              ))}
                        </select>
                     </div>
                     <div className="flex flex-col gap-2">
                         <label htmlFor="creditInput">Credits</label>
                        <input value={creditInput} id="creditInput" readOnly onFocus={() => setActiveInput("credits")}/>
                     </div>
                    </>}
                     <button className="p-2" onClick={addEntry}>
                          <Plus size={24} />
                     </button>
                </div>
                <div className="flex flex-row gap-2 overflow-x-auto w-full">
                   {!toggle && currentGrades.map( ([grade, weight], index) => (
                        <div key={index} className="flex flex-col gap-1 shrink-0">
                            <div className="flex items-center justify-between">
                                <p>Grade: {grade}</p>
                                <button onClick={() => removeEntry(index)}>×</button>
                            </div>
                            <p>Weight: {weight}</p>
                        </div>
   
                    ))}
                    {toggle && currentGPA.map( ([grade, credits], index) => (
                        <div key={index} className="flex flex-col gap-1 shrink-0">
                            <div className="flex items-center justify-between">
                                <p>Grade: {grade}</p>
                                <button onClick={() => removeEntry(index)}>×</button>
                            </div>
                            <p>Credits: {credits}</p>
                        </div>
   
                    ))}
                </div>
                {calculated && (<div className="flex flex-row gap-2">
                    {toggle && <> <div className="flex flex-col gap-2 flex-1">
                        <div className="flex justify-between items-center">
                           <p>Courses</p>
                           <p>{totalCourses}</p>
                        </div>
                        <div className="flex justify-between items-center">
                           <p>Credits</p>
                           <p>{totalCredits}</p>
                        </div>
                    </div>
                   
                    <div className="flex flex-col gap-2 flex-1">
                        <div className="flex justify-between items-center">
                           <p>GPA</p>
                           <p>{cgpa} / 4.33</p>
                        </div>
                    </div> </>}
                     {!toggle && <> <div className="flex flex-col gap-2 flex-1">
                        <div className="flex justify-between items-center">
                           <p>Course goal (%)</p>
                           <input value={remainingGradeGoal} readOnly onFocus={() => setActiveInput("goal")}/>
                        </div>
                        <div className="flex justify-between items-center">
                           <p>Required Grade</p>
                           <p>{remainingNeeded}</p>
                        </div>
                    </div>
                   
                     <div className="flex flex-col gap-2 flex-1">
                        <div className="flex justify-between items-center">
                           <p>Average grade</p>
                           <p>{averageGrade}%</p>
                        </div>
                    </div> </>}
   
                </div>)}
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
                   
                    {!toggle && <button onClick={() => handleInput(".")}>.</button>}
                    {toggle && <button onClick={() => clear()}>C</button>}
                    <button onClick={() => handleInput("0")}>0</button>
                    <button onClick={() => handleDelete()}>⌫</button>
            </div>
            <button onClick={() => calculate()}>Calculate</button>
           
        </>
    )

}

export default Grades