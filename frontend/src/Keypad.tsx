function Keypad(){
    return(
        <div className="grid grid-cols-4 gap-2 w-full">
            <button className="calc-button calc-clear">C</button>
            <button className="calc-button calc-operation">(</button>
            <button className="calc-button calc-operation">)</button>
            <button className="calc-button calc-operation">÷</button>

            <button className="calc-button calc-number">7</button>
            <button className="calc-button calc-number">8</button>
            <button className="calc-button calc-number">9</button>
            <button className="calc-button calc-operation">×</button>

            <button className="calc-button calc-number">4</button>
            <button className="calc-button calc-number">5</button>
            <button className="calc-button calc-number">6</button>
            <button className="calc-button calc-operation">−</button>

            <button className="calc-button calc-number">1</button>
            <button className="calc-button calc-number">2</button>
            <button className="calc-button calc-number">3</button>
            <button className="calc-button calc-operation">+</button>

            <button className="calc-button calc-clear">⌫</button>
            <button className="calc-button calc-number">0</button>
            <button className="calc-button calc-number">.</button>
            <button className="calc-button calc-equals">=</button>
        </div>
    )
}

export default Keypad