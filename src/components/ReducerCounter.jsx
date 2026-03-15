import { useReducer } from "react";

function reducer(state, action) {

    switch (action.type) {

        case "inc":
            return { count: state.count + 1 };

        case "dec":
            return { count: state.count - 1 };

        case "reset":
            return { count: 0 };

        default:
            return state;
    }
}

export default function ReducerCounter() {

    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div className="p-4 border rounded">
            <h2 className="text-xl font-bold">useReducer</h2>
            <p>{state.count}</p>
            <div className="flex items-center gap-10">
                <button className="p-6 bg-teal-500 text-white rounded" onClick={() => dispatch({ type: "inc" })}>+</button>
                <button className="p-6 bg-red-500 text-white rounded" onClick={() => dispatch({ type: "dec" })}>-</button>
                <button className="p-6 bg-yellow-500 text-slate-800 rounded" onClick={() => dispatch({ type: "reset" })}>reset</button>
            </div>
        </div>
    );
}