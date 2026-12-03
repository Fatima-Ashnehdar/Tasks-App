"use client";

import { useState } from "react";

type ApiResponse<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string };

type User = {
  name: string;
  age: number;
};

function isSuccess<T>(
  response: ApiResponse<T>,
): response is { status: "success"; data: T } {
  return response.status === "success";
}

export function FourthTask() {
  const [result, setResult] = useState<ApiResponse<User> | null>(null);

  const handleClick = () => {
    setResult({
      status: "success",
      data: { name: "Fatemeh", age: 25 },
    });
  };

  return (
    <div className="flex flex-col gap-y-3">
      <p className="text-lg text-gray-700 pr-4 tracking-wide">API Response :</p>
      <div className="flex items-center gap-x-8">
        <button
          onClick={handleClick}
          className="bg-blue-200 rounded-md py-1.5 px-3 w-fit cursor-pointer"
        >
          <p className="text-xs text-blue-700 tracking-wide">Fetch Data</p>
        </button>
        {result && (
          <div className="bg-green-100 border border-green-500 rounded-full px-3 py-1">
            {isSuccess(result) ? (
              <p className="text-sm text-green-600">
                {result.status} - {result.data.name} - {result.data.age}
              </p>
            ) : (
              <p className="text-red-600">
                {result.status} - {result.message}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
