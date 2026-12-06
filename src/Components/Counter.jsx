import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => (c > 0 ? c - 1 : 0));
  const reset = () => setCount(0);

  return (
    <section className="card counter-card">
      <h2>Counter</h2>
      <p className="value" aria-live="polite">{count}</p>

      {count === 0 && <p className="message">Minimum limit reached</p>}

      <div className="actions">
        <button onClick={decrement} disabled={count === 0}>Decrement</button>
        <button onClick={increment}>Increment</button>
        <button className="secondary" onClick={reset}>Reset</button>
      </div>
    </section>
  );
}
