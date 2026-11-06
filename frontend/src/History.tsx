import type { Calculation } from "./Calculator";

type HistoryProps = {
    onPress: (value: string) => void;
    onDelete: () => void;
    currHistory: Calculation[]

};

function History({ onPress, onDelete, currHistory }: HistoryProps){

    return(
            <ul className="list-none flex flex-col gap-2">
                {currHistory.map((calculation, index)=>(
                    <li key={index}>
                        <button className="w-[96%] rounded-lg  bg-green-900 hover:bg-green-800  p-3 text-left transition-colors duration-200 cursor-pointer" onClick={() => onPress(calculation.result)}>
                            <div>
                             {calculation.expression}
                            </div>
                            <div>
                             {calculation.result}
                             </div>
                        </button>
                    </li>
                ))
                }
            </ul>
    )
}

export default History