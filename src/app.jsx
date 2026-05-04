import { useState } from "react";
import CounterApp from "./components/CounterApp";
import RandomNumber from "./components/RandomNumber";

function App() {
  const [page, setPage] = useState("counter");

  return (
    <div className="app">
      <h1>Mini React Projects</h1>

      <div className="nav">
        <button onClick={() => setPage("counter")}>CounterApp</button>
        <button onClick={() => setPage("random")}>RandomNumber</button>
      </div>

      <div className="content">
        {page === "counter" && <CounterApp/>}
        {page === "random" && <RandomNumber/>}
      </div>
    </div>
  );
}

export default App;