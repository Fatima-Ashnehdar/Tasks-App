"use client";

import { useState, useEffect } from "react";

export function BeforeCounter() {
  const [count, setCount] = useState(0);
  const [double, setDouble] = useState(0);

  useEffect(() => {
    setDouble(count * 2);
  }, [count]);

  return (
    <div className="flex flex-col gap-y-3">
      <p className="text-lg text-gray-700 pr-4 tracking-wide">
        Unnecessary `useEffect` :
      </p>
      <div className="flex flex-col gap-y-3">
        <div className="flex gap-x-6">
          <p>count: {count}</p>
          <p>double: {double}</p>
        </div>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-pink-200 px-3 py-1.5 rounded-md cursor-pointer w-fit"
        >
          <p className="text-xs text-pink-700 tracking-wide">Increase</p>
        </button>
      </div>
    </div>
  );
}
