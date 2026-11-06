import type { Calculation } from "./Calculator";

type HistoryProps = {
    onPress: (value: string) => void;
    currHistory: Calculation[]
};

function History({ onPress, currHistory }: HistoryProps){

    return(
            <ul className="list-none flex flex-col gap-2">
                {currHistory.map((calculation, index)=>(
                    <li key={index}>
                        <button className="w-[96%] rounded-lg  bg-green-900 hover:bg-green-800  p-3 text-left transition-colors duration-200 cursor-pointer" onClick={() => onPress(calculation.result)}>
                            <div className="text-sm text-gray-400">
                             {calculation.expression}
                            </div>
                            <div className="text-xl">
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