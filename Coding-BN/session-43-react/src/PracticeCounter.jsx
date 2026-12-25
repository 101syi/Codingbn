import { useState } from "react";

export default function PracticeCounter() {
    const [count, setCount] = useState(1);
    const min = 1;
    const max = 5;

    function addOne() {
        setCount(previousCount => Math.min(previousCount + 1, max));
    }
    function minusOne() {
        setCount(previousCount => Math.max(previousCount - 1, min));
    }
    function resetZero() {
        setCount(previousCount => 1);
    }

    return (
        <div>
            <p>Training Level: {count}</p>
            <div className="flex gap-4 justify-center align-middle">
                <button type="button" onClick={addOne} disabled={count >= max} className="border-2 border-green-500 rounded">+1</button>
                <button type="button" onClick={minusOne} disabled={count <= min} className="border-2 border-red-500 rounded">-1</button>
                <button type="button" onClick={resetZero} className="border-2 border-black rounded">Reset</button>
            </div>
            
        </div>
    );
}