import React, { useEffect, useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count ${count}`;
    }, [count]);
    return (
        <div className="p-4 border rounded">
            <h2 className="text-xl font-bold">useState + useEffect</h2>

            <p className="text-lg">{count}</p>

            <button
                className="px-3 py-1 bg-blue-500 text-white rounded mr-2"
                onClick={() => setCount(count + 1)}
            >
                +
            </button>

            <button
                className="px-3 py-1 bg-red-500 text-white rounded"
                onClick={() => setCount(count - 1)}
            >
                -
            </button>
        </div>
    )
}

export default Counter