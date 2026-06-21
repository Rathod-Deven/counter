import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h1 className="counter-title">Counter</h1>
      
      <div className={`counter-display ${count > 0 ? 'positive' : count < 0 ? 'negative' : ''}`}>
        {count}
      </div>

      <div className="button-group">
        <button className="btn decrease" onClick={() => setCount(count - 1)}>
          Decrease
        </button>
        
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
        
        <button className="btn increase" onClick={() => setCount(count + 1)}>
          Increase
        </button>
      </div>
    </div>
  );
};

export default Counter;
