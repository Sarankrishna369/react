import "./Cal.css";

function Cal() {
  return (
    <>
      <div className="cal">
        <input type="text" placeholder="0" />
        <div className="button">
          <button className="g">AC</button>
          <button className="g">+/-</button>
          <button className="g">%</button>
          <button className="y">/</button>
          <button className="d">7</button>
          <button className="d">8</button>
          <button className="d">9</button>
          <button className="y">*</button>
          <button className="d">4</button>
          <button className="d">5</button>
          <button className="d">6</button>
          <button className="y">-</button>
          <button className="d">1</button>
          <button className="d">2</button>
          <button className="d">3</button>
          <button className="y">+</button>
          <button className="g">SC</button>
          <button className="d">0</button>
          <button className="d">.</button>
          <button className="y">=</button>
        </div>
      </div>
    </>
  );
}
export default Cal;