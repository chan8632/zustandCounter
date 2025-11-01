import React from "react";
import useCounterStore from "./stores/counterStore";
import CountBox from "./components/CounterBox"; // CountBox 컴포넌트 경로 확인
import "./App.css"; // App.css 임포트

function App() {
  const { count, increase, decrease, increaseBy, decreaseBy } =
    useCounterStore();

  return (
    <div className="App">
      <h3>
        App: <span className="number-display">{count}</span>
      </h3>
      <CountBox />
      <div>
        <div className="button-container">
          <button onClick={increase}>increase</button>
          <button onClick={decrease}>decrease</button>
        </div>
        <div className="button-container">
          <button onClick={() => increaseBy(10)}>increaseBy 10</button>
          <button onClick={() => decreaseBy(10)}>decreaseBy 10</button>
        </div>
      </div>
    </div>
  );
}

export default App;
