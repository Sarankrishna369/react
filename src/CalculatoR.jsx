import { useState } from "react";
import "./Calculator.css"

const CalculatoR = () => {
    const [input, setInput] = useState("");
  return (
    
      <div className="cal">
        <input type="text" value={input} readOnly />
        <div className="button">
          <button className="g" onClick={() => setInput("")}>AC</button>
          <button className="g" onClick={() => setInput(input + 5)}>+/-</button>
          <button className="g" onClick={() => setInput(input + 5)}>%</button>
          <button className="y" onClick={() => setInput(input + 5)}>/</button>
          <button className="d" onClick={() => setInput(input + 7)}>7</button>
          <button className="d" onClick={() => setInput(input + 8)}>8</button>
          <button className="d" onClick={() => setInput(input + 9)}>9</button>
          <button className="y" onClick={() => setInput(input + "*")}>*</button>
          <button className="d" onClick={() => setInput(input + 4)}>4</button>
          <button className="d" onClick={() => setInput(input + 5)}>5</button>
          <button className="d" onClick={() => setInput(input + 6)}>6</button>
          <button className="y" onClick={() => setInput(input + 5)}>-</button>
          <button className="d" onClick={() => setInput(input + 1)}>1</button>
          <button className="d" onClick={() => setInput(input + 2)}>2</button>
          <button className="d" onClick={() => setInput(input + 3)}>3</button>
          <button className="y" onClick={() => setInput(input + "+" )}>+</button>
          <button className="g" onClick={() => setInput("")}>SC</button>
          <button className="d" onClick={() => setInput(input + 0)}>0</button>
          <button className="d" onClick={() => setInput(input + ".")}>.</button>
          <button className="y" onClick={() => setInput(eval(input))}>=</button>
        </div>
      </div>
  )};
export default CalculatoR;


    




