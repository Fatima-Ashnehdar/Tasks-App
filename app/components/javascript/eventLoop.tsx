"use client";

import { useState } from "react";

export function EventLoop() {
  const [results, setResults] = useState<string[]>([]);

  const handleClick = () => {
    setResults((prev) => [...prev, "Fatemeh"]);

    setTimeout(() => {
      setResults((prev) => [...prev, "timer 1"]);
    }, 1000);

    Promise.resolve().then(() => {
      setResults((prev) => [...prev, "Promise 1"]);
    });

    setResults((prev) => [...prev, "Ashnehdar"]);

    setTimeout(() => {
      setResults((prev) => [...prev, "timer 2"]);
    }, 1000);

    Promise.resolve().then(() => {
      setResults((prev) => [...prev, "Promise 2"]);
    });
  };

  return (
    <div className="flex flex-col gap-y-3">
      <p className="text-lg text-gray-700 pr-4 tracking-wide">Event loop :</p>
      <div className="flex gap-x-7">
        <button
          onClick={handleClick}
          className="cursor-pointer bg-blue-200 rounded-md py-1.5 px-3"
        >
          <p className="text-xs text-blue-700 tracking-wide">Update</p>
        </button>
        <div className="flex gap-x-4">
          {results.map((result, index) => (
            <p key={index} className="text-gray-700">
              {result}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
