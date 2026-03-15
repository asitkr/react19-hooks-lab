import { useLayoutEffect, useRef } from "react";

export default function LayoutExample() {

  const boxRef = useRef(null);

  useLayoutEffect(() => {

    const rect = boxRef.current.getBoundingClientRect();

    console.log("Box size:", rect);

  }, []);

  return (
    <div className="p-4 border rounded">

      <h2 className="text-xl font-bold">useLayoutEffect</h2>

      <div
        ref={boxRef}
        className="w-40 h-20 bg-blue-300"
      >
        Measure me
      </div>

    </div>
  );
}