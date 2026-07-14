"use client";

import { useState } from "react";
import { openSans } from "@/lib/fonts";

type ResultCardProps = {
  shortUrl: string;
};

export default function ResultCard({ shortUrl }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="
      mt-8
      ml-20
      w-full
      max-w-3xl
      border
      border-[#8A2D2D]
      bg-[#D9B9A8]
      p-4
      flex
      justify-between
      items-center
      "
    >
      <div>
        <p className="text-[#8A2D2D] font-semibold">
          Your Short Link
        </p>

        <p
          className={`${openSans.className} text-xl font-bold text-[#8A2D2D] mt-2`}
        >
          {shortUrl}
        </p>
      </div>

      <button
        onClick={handleCopy}
        className={`${openSans.className} bg-[#8A2D2D] px-8 py-3 text-[#EEE0CC] font-semibold shadow-[0_7px_20px_rgba(123,37,37,0.5)] hover:bg-[#5F7754] transition-colors duration-300`}
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}