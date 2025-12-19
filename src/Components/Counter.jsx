import React, { useState } from "react";
import "./Counter.css";
const Counter = () => {
  const [Count, setcount] = useState(0);
  const handleclick = () => {
    if (Count < 50) {
      setcount(Count + 1);
    }
  };
  return (
    <div className="counter-container">
      <p id="title">You have clicked {Count} times</p>
      <button id="btn" onClick={handleclick}>
        Click Me
      </button>
    </div>
  );
};

export default Counter;
