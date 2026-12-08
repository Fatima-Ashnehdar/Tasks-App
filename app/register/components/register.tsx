"use client";

/**@format */

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { mockRegister } from "../data/mock-register";

import { X } from "lucide-react";

import { useRef } from "react";

export function Register() {
  const phoneInput = useRef<HTMLInputElement>(null);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-y-12 bg-white w-full max-w-md rounded-2xl px-4 py-12"
    >
      <div className="flex flex-col gap-y-4">
        <p className="text-base text-gray-800">{mockRegister.title}</p>
        <p className="text-sm text-gray-800">{mockRegister.text}</p>
      </div>
      <div className="flex flex-col gap-y-8">
        <div className="flex flex-col gap-y-2 relative">
          <label htmlFor="phone" className="text-sm text-gray-900">
            {mockRegister.label}
          </label>
          <Input
            ref={phoneInput}
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="09126996755"
            className="h-11 pr-4 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
            cursor-pointer"
          />
          <Button
            onClick={() => {
              if (phoneInput.current) {
                phoneInput.current.value = "";
                phoneInput.current.focus();
              }
            }}
            aria-label="Clear phone number"
            type="button"
            variant={"ghost"}
            className="absolute top-8.5 right-1 cursor-pointer"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="flex flex-col gap-y-3">
          <Button type="submit" variant={"shoppingCard"} size={"xl"}>
            <p>Confirm</p>
          </Button>
          <p className="text-xs text-gray-800 text-center">
            By entering <span className="text-primary">Zihome</span> you accept
            our Terms of Use and Privacy Policy.
          </p>
        </div>
      </div>
    </form>
  );
}
