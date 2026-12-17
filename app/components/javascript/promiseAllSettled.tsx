"use client";

import { useState } from "react";

export function PromiseAllSettled() {
  const [results, setResults] = useState<PromiseSettledResult<string>[]>([]);

  const handleClick = () => {
    const a = Promise.resolve("fulfilled");
    const b = Promise.reject("rejected");
    const c = Promise.resolve("fulfilled");

    Promise.allSettled([a, b, c]).then((results) => {
      setResults(results);
    });
  };

  return (
    <div className="flex flex-col gap-y-3">
      <p className="text-lg text-gray-700 pr-4 tracking-wide">
        Promise.allSettled :
      </p>
      <div className="flex flex-col gap-y-3 sm:flex-row sm:items-center sm:gap-x-7">
        <button
          onClick={handleClick}
          className="cursor-pointer bg-blue-200 rounded-md py-1.5 px-3 w-fit"
        >
          <p className="text-xs text-blue-700 tracking-wide">Update Results</p>
        </button>
        <div className="flex flex-wrap gap-3">
          {results.map((result, index) => (
            <div key={index}>
              <p
                className={
                  result.status === "fulfilled"
                    ? "text-green-700 text-wide text-sm border border-green-500 bg-green-100 rounded-full px-3 py-0.5"
                    : "text-red-700 text-wide text-sm border border-red-500 bg-red-100 rounded-full px-3 py-0.5"
                }
              >
                {result.status === "fulfilled" ? result.value : result.reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
