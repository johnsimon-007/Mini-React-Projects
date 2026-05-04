import { useState } from "react";

function CounterApp() {

    const [count, setcount] = useState(0)

    const increment = () => {
        setcount(count + 1)
    }

    const decrement = () => {
        if (count > 0) {
            setcount(count - 1)
        }
    }

    const reset = () => {
        setcount(0)
    }

    return (
        <div className="container">
            <h1>Counter App</h1>
            <h2 className="count">{count}</h2>
            <div className="buttons">
                <button onClick={increment}>+1</button>
                <button onClick={decrement}>-1</button><br/><br/>
                <button onClick={reset}>Reset</button>
            </div>
        </div>)
}
export default CounterApp;