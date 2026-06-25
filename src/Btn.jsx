import React from 'react';
import { useCounterStore } from "./store";

const Btn = () => {
  const incrementCount = useCounterStore((s) => s.incrementCount);
  const decrementCount = useCounterStore((s) => s.decrementCount);
  const resetCount = useCounterStore((s) => s.resetCount);
  const incrementByFive = useCounterStore((s) => s.incrementByFive);
  const decrementByFive = useCounterStore((s) => s.decrementByFive);

  return (
    <div style={{ display: 'flex', gap: '8px', marginTop: '15px' }}>
      <button onClick={incrementCount}>+</button>
      <button onClick={decrementCount}>-</button>
      <button onClick={resetCount}>reset</button>
      <button onClick={incrementByFive}>+5</button>
      <button onClick={decrementByFive}>-5</button>
    </div>
  );
};

export default Btn;