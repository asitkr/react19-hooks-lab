import { useId } from "react";

export default function FormExample() {

  const id = useId();

  console.log("Generated ID:", id);

  return (
    <div className="p-4 border rounded">

      <h2 className="text-xl font-bold">useId</h2>

      <label htmlFor={id}>Email</label>

      <input
        id={id}
        type="email"
        className="border p-2 ml-2"
      />

    </div>
  );
}