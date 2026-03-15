import { useEffect, useRef } from "react";

export default function FocusInput() {
    const inputRef = useRef(null);
    useEffect(() => {
        inputRef.current.focus();
    }, [])

    return (
        <div className="p-4 border rounded">
            <h2 className="text-xl font-bold">useRef</h2>
            <input
                ref={inputRef}
                className="border p-2 mr-2"
                placeholder="Type here"
            />

            <button
                className="px-3 py-1 bg-green-500 text-white rounded"
            >
                Focus
            </button>

        </div>
    );
}