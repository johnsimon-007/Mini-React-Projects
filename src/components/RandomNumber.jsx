import { useState } from "react";

function RandomNumber() {
  const [num, setNum] = useState(0);

  const generate = () => {
    const random = Math.floor(Math.random() * 100);
    setNum(random);
  };

  return (
    <div className="container">
      <h1>Random Number</h1>
      <h2>{num}</h2>
      <button onClick={generate}>Generate</button>
    </div>
  );
}

export default RandomNumber;