type SidebarProps = {
    onPress: (value: string) => void;
    scientific: boolean
};

function Sidebar({ scientific, onPress }: SidebarProps){

    return(
        <div className={`shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out ${scientific ? "	w-[240px]" : "w-0"}`}>
            <div className="grid grid-cols-2 gap-2 w-[240px] shrink-0">
    
                <button className="calc-button calc-operation" onClick={() => onPress("sin")}>sin</button>
                <button className="calc-button calc-operation" onClick={() => onPress("cos")}>cos</button>

                <button className="calc-button calc-operation" onClick={() => onPress("tan")}>tan</button>
                <button className="calc-button calc-operation" onClick={() => onPress("√")}>√</button>
                
                <button className="calc-button calc-operation" onClick={() => onPress("ln")}>ln</button>
                <button className="calc-button calc-operation" onClick={() => onPress("log")}>log</button>
                
                <button className="calc-button calc-operation" onClick={() => onPress("x²")}>x²</button>
                <button className="calc-button calc-operation" onClick={() => onPress("xʸ")}>xʸ</button>

                <button className="calc-button calc-operation" onClick={() => onPress("π")}>π</button>
                <button className="calc-button calc-operation" onClick={() => onPress("e")}>e</button>
            </div>
        </div>
    )
}

export default Sidebar