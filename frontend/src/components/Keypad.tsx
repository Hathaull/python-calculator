type KeypadProps = {
    onPress: (value: string) => void;
};

function Keypad({ onPress }: KeypadProps){


    return(
        <div className="grid grid-cols-4 gap-2 w-[400px] shrink-0">
            <button className="calc-button calc-clear" onClick={() => onPress("C")}>C</button>
            <button className="calc-button calc-operation" onClick={() => onPress("(")}>(</button>
            <button className="calc-button calc-operation" onClick={() => onPress(")")}>)</button>
            <button className="calc-button calc-operation" onClick={() => onPress("÷")}>÷</button>

            <button className="calc-button calc-number" onClick={() => onPress("7")}>7</button>
            <button className="calc-button calc-number" onClick={() => onPress("8")}>8</button>
            <button className="calc-button calc-number" onClick={() => onPress("9")}>9</button>
            <button className="calc-button calc-operation" onClick={() => onPress("x")}>×</button>

            <button className="calc-button calc-number" onClick={() => onPress("4")}>4</button>
            <button className="calc-button calc-number" onClick={() => onPress("5")}>5</button>
            <button className="calc-button calc-number" onClick={() => onPress("6")}>6</button>
            <button className="calc-button calc-operation" onClick={() => onPress("-")}>−</button>

            <button className="calc-button calc-number" onClick={() => onPress("1")}>1</button>
            <button className="calc-button calc-number" onClick={() => onPress("2")}>2</button>
            <button className="calc-button calc-number" onClick={() => onPress("3")}>3</button>
            <button className="calc-button calc-operation" onClick={() => onPress("+")}>+</button>

            <button className="calc-button calc-clear" onClick={() => onPress("⌫")}>⌫</button>
            <button className="calc-button calc-number" onClick={() => onPress("0")}>0</button>
            <button className="calc-button calc-number" onClick={() => onPress(".")}>.</button>
            <button className="calc-button calc-equals" onClick={() => onPress("=")}>=</button>
        </div>
    )
}

export default Keypad