import { useState } from "react";

function CounterTwo () {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1)
    }

    // const decrement = () => {
    //     setCount(count - 1)
    // }

    const reset = () => {
        setCount(0)
    }
    

    return (
        <section>
            <h2>Function Component with Use State</h2>
            <div className="counter">
                <input type="button" value="Minus" onClick={() => setCount(count - 1)} />
                <input type="text" value={count} readOnly />
                <input type="button" value="Plus" onClick={increment} />
                <br></br>
                <input type="button" value="reset" onClick={reset} />
            </div>
        </section>
    );
}

export default CounterTwo;