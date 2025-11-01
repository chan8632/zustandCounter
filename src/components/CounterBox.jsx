// components/CountBox.js
import React from "react";
import useCounterStore from "../stores/counterStore"; // 스토어 경로 확인

function CountBox() {
  const { count } = useCounterStore();

  return (
    <h3>
      CountBox: <span className="number-display">{count}</span>
    </h3>
  );
}

export default CountBox;
