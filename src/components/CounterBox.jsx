// components/CountBox.js
import React from "react";
import useCounterStore from "../stores/counterStore"; // 스토어 경로 확인

function CountBox() {
  const { count } = useCounterStore();

  return (
    <h2>
      CountBox: <span className="number-display">{count}</span>
    </h2>
  );
}

export default CountBox;
