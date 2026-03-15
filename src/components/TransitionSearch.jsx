import { useState, useTransition, useDeferredValue } from "react";

export default function TransitionSearch() {
  const [text, setText] = useState("");
  const [isPending, startTransition] = useTransition();

  const deferred = useDeferredValue(text);

  const handleChange = (e) => {

    const value = e.target.value;

    startTransition(() => {
      setText(value);
    });

  };

  return (
    <div className="p-4 border rounded">

      <h2 className="text-xl font-bold">
        useTransition + useDeferredValue
      </h2>

      <input
        className="border p-2"
        onChange={handleChange}
      />

      {isPending && <p>Loading...</p>}

      <p>Value: {deferred}</p>

    </div>
  );
}