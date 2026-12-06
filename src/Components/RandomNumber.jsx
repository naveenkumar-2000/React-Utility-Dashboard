import { useState } from "react";

export default function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generate = () => setNumber(Math.floor(Math.random() * 100) + 1);

  return (
    <section className="card random-card">
      <h2>Random Number Generator</h2>

      {number === null ? (
        <p className="message">No number generated yet</p>
      ) : (
        <p className="value" aria-live="polite">{number}</p>
      )}

      <div className="actions">
        <button onClick={generate}>Generate Random Number</button>
      </div>
    </section>
  );
}
