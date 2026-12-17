"use client";

import { useState, useEffect, useRef } from "react";

export function EventLoop() {
  const [results, setResults] = useState<string[]>([]);

  const [isRunning, setIsRunning] = useState(false);
  const isRunningRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleClick = () => {
    if (isRunningRef.current) return;

    isRunningRef.current = true;
    setIsRunning(true);
    setResults([]);

    setResults((prev) => [...prev, "Fatemeh"]);

    const timer1 = setTimeout(() => {
      setResults((prev) => [...prev, "timer 1"]);
    }, 1000);

    Promise.resolve().then(() => {
      setResults((prev) => [...prev, "Promise 1"]);
    });

    setResults((prev) => [...prev, "Ashnehdar"]);

    const timer2 = setTimeout(() => {
      isRunningRef.current = false;
      setIsRunning(false);
      setResults((prev) => [...prev, "timer 2"]);
    }, 1000);

    Promise.resolve().then(() => {
      setResults((prev) => [...prev, "Promise 2"]);
    });
    timersRef.current = [timer1, timer2];
  };

  return (
    <div className="flex flex-col gap-y-3">
      <p className="text-lg text-gray-700 pr-4 tracking-wide">Event loop :</p>
      <div className="flex flex-wrap gap-x-7 gap-y-3">
        <button
          onClick={handleClick}
          disabled={isRunning}
          className="cursor-pointer bg-blue-200 rounded-md py-1.5 px-3"
        >
          <p className="text-xs text-blue-700 tracking-wide">Update</p>
        </button>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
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
