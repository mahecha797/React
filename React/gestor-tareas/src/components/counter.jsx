import { useState } from 'react';
import './Counter.css';

export default function Counter({ initial = 0, step = 1 }) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);

  return (
    <div className="counter">
      <p className="counter__value" aria-live="polite">
        {count}
      </p>
      <div className="counter__actions">
        <button className="btn" onClick={decrement} aria-label="Disminuir">−</button>
        <button className="btn" onClick={increment} aria-label="Aumentar">+</button>
      </div>
    </div>
  );
}
