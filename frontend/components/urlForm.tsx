"use client";

import { useState } from "react";
import { openSans } from "@/lib/fonts";

type UrlFormProps = {
  setShortUrl: React.Dispatch<React.SetStateAction<string>>;
};

export default function UrlForm({ setShortUrl }: UrlFormProps) {
  const [url, setUrl] = useState("");
  
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/url/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error(result.message);
      return;
    }

    setShortUrl(`http://localhost:5000/api/url/${result.data.shortCode}`);

    // Clear the input after success
    setUrl("");

  } catch (err) {
    console.error("Failed to shorten URL:", err);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-row mt-5 w-full max-w-3xl"
    >
      <input
        required
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://your-very-long-url.com/paste/it/here"
        className={`${openSans.className} flex-1 border border-[#7B2525] bg-transparent px-3 py-4 text-[#5F7754] placeholder:text-[#5F7754]/50 text-xl outline-none`}
      />

      <button
        type="submit"
        className={`${openSans.className} bg-[#7B2525] px-6 text-[#EEE0CC] font-semibold tracking-wider shadow-[0_7px_20px_rgba(123,37,37,0.5)] hover:bg-[#5F7754] transition-colors duration-300`}
      >
        Shorten →
      </button>
    </form>
  );
}